{
  lib,
  stdenv,
  bun,
  nodejs_24,
  python3,
  autoPatchelfHook,
  makeWrapper,
}:

let
  nodejs = nodejs_24;
  packageJSON = lib.importJSON ../package.json;

  # Dependencies as a fixed-output derivation. `--ignore-scripts` keeps the
  # closure pure JavaScript so the hash stays stable across machines.
  # Refresh after `bun.lock` changes: set `outputHash` to `lib.fakeHash`,
  # run `nix build .#daydo.deps`, copy back the hash Nix reports.
  deps = stdenv.mkDerivation {
    pname = "${packageJSON.name}-deps";
    inherit (packageJSON) version;

    src = lib.fileset.toSource {
      root = ../.;
      fileset = lib.fileset.unions [
        ../package.json
        ../bun.lock
      ];
    };

    nativeBuildInputs = [ bun ];

    dontConfigure = true;
    dontFixup = true;

    buildPhase = ''
      runHook preBuild
      export HOME="$TMPDIR"
      bun install --frozen-lockfile --ignore-scripts
      runHook postBuild
    '';

    installPhase = ''
      runHook preInstall
      mkdir -p "$out"
      cp -R node_modules "$out/node_modules"
      runHook postInstall
    '';

    outputHashMode = "recursive";
    outputHashAlgo = "sha256";
    outputHash = "sha256-gHUMEZA+xNFJRfZT2ecG8+Vz9tllkuEhoaBjPSjGMs0=";
  };
in
stdenv.mkDerivation {
  pname = packageJSON.name;
  inherit (packageJSON) version;

  src = lib.fileset.toSource {
    root = ../.;
    fileset = lib.fileset.unions [
      ../package.json
      ../bun.lock
      ../tsconfig.json
      ../nuxt.config.ts
      ../app
      ../config
      ../server
      ../shared
      ../public
    ];
  };

  nativeBuildInputs = [
    nodejs
    python3
    autoPatchelfHook
    makeWrapper
  ];

  # libstdc++ for the better-sqlite3 native addon.
  buildInputs = [ stdenv.cc.cc.lib ];

  configurePhase = ''
    runHook preConfigure

    cp -R ${deps}/node_modules ./node_modules
    chmod -R u+w ./node_modules
    patchShebangs node_modules

    runHook postConfigure
  '';

  buildPhase = ''
    runHook preBuild

    export HOME="$TMPDIR"
    export NODE_ENV=production
    export NUXT_TELEMETRY_DISABLED=1
    export PYTHON="${python3}/bin/python3"

    # Throwaway database so the SSR prerender of '/' can load the server code.
    export NUXT_DATABASE_URL="$TMPDIR/daydo-build.sqlite3"

    # autoPatchelfHook only runs in the fixup phase; the prerender dlopen()s
    # the addon before that, so expose libstdc++ now.
    export LD_LIBRARY_PATH="${stdenv.cc.cc.lib}/lib''${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"

    # better-sqlite3 bundles prebuilt addons: the host one makes binding.gyp
    # skip the compile, and the musl ones reach the output unpatchable.
    rm -r node_modules/better-sqlite3/prebuilds

    # Build better-sqlite3 from source with npm's bundled node-gyp so it targets
    # the pinned Node.js ABI; the build must run under that same Node.js too.
    echo "==> compiling better-sqlite3 native addon"
    (cd node_modules/better-sqlite3 && "${nodejs}/bin/node" \
      "${nodejs}/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js" \
      rebuild --release --nodedir="${nodejs}")

    echo "==> building Nuxt application"
    "${nodejs}/bin/node" node_modules/.bin/nuxt build

    runHook postBuild
  '';

  installPhase = ''
    runHook preInstall

    mkdir -p "$out/share/daydo"
    cp -R .output "$out/share/daydo/.output"
    cp -R server/database/migrations "$out/share/daydo/migrations"

    makeWrapper "${nodejs}/bin/node" "$out/bin/daydo" \
      --add-flags "$out/share/daydo/.output/server/index.mjs" \
      --set-default NITRO_PORT 3000 \
      --set NUXT_DATABASE_MIGRATIONS_DIR "$out/share/daydo/migrations"

    runHook postInstall
  '';

  # Exposed so the dependency hash can be refreshed: `nix build .#daydo.deps`.
  passthru.deps = deps;

  meta = {
    description = packageJSON.description;
    homepage = "https://daydo.t2d.studio";
    mainProgram = "daydo";
    platforms = lib.platforms.linux;
  };
}
