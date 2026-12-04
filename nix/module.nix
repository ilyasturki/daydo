{ self }:
{
  config,
  lib,
  pkgs,
  ...
}:

let
  cfg = config.services.daydo;
in
{
  options.services.daydo = {
    enable = lib.mkEnableOption "the DayDo task management app";

    package = lib.mkOption {
      type = lib.types.package;
      default = self.packages.${pkgs.stdenv.hostPlatform.system}.daydo;
      defaultText = lib.literalExpression "daydo.packages.\${system}.daydo";
      description = "The DayDo package to run.";
    };

    host = lib.mkOption {
      type = lib.types.str;
      default = "127.0.0.1";
      description = "Address the Nitro server binds to. Keep loopback when fronted by a reverse proxy.";
    };

    port = lib.mkOption {
      type = lib.types.port;
      default = 3000;
      description = "TCP port the Nitro server listens on.";
    };

    siteUrl = lib.mkOption {
      type = lib.types.nullOr lib.types.str;
      default = null;
      example = "https://daydo.example.com";
      description = "Public URL of the site, used by SEO modules. Sets NUXT_SITE_URL when non-null.";
    };

    stateDir = lib.mkOption {
      type = lib.types.str;
      default = "daydo";
      description = ''
        Name of the directory created under /var/lib for persistent state.
        Used as systemd StateDirectory= and is the parent of the default database file.
      '';
    };

    databaseUrl = lib.mkOption {
      type = lib.types.str;
      default = "/var/lib/${cfg.stateDir}/db.sqlite3";
      defaultText = lib.literalExpression ''"/var/lib/''${cfg.stateDir}/db.sqlite3"'';
      description = ''
        Filesystem path to the SQLite database. If you override this outside
        /var/lib/<stateDir>, you must arrange for the service user to have
        access yourself (DynamicUser only sees its StateDirectory).
      '';
    };

    environmentFile = lib.mkOption {
      type = lib.types.nullOr lib.types.path;
      default = null;
      example = "/run/secrets/daydo.env";
      description = ''
        Path to a systemd EnvironmentFile providing secrets. At minimum:

          NUXT_APP_SECRET=<32+ char random string>

        Optional, for OAuth sign-in:

          NUXT_OAUTH_GOOGLE_CLIENT_ID=
          NUXT_OAUTH_GOOGLE_CLIENT_SECRET=
          NUXT_OAUTH_GITHUB_CLIENT_ID=
          NUXT_OAUTH_GITHUB_CLIENT_SECRET=

        Optional, for server-side product events sent to Umami:

          NUXT_UMAMI_API_URL=

        Typically rendered by sops-nix or agenix.
      '';
    };

    openFirewall = lib.mkOption {
      type = lib.types.bool;
      default = false;
      description = "Open cfg.port in the firewall. Leave off when behind a reverse proxy.";
    };
  };

  config = lib.mkIf cfg.enable {
    systemd.services.daydo = {
      description = "DayDo task management app";
      wantedBy = [ "multi-user.target" ];
      after = [ "network.target" ];

      environment = lib.filterAttrs (_: v: v != null) {
        NITRO_HOST = cfg.host;
        NITRO_PORT = toString cfg.port;
        NUXT_DATABASE_URL = cfg.databaseUrl;
        NUXT_SITE_URL = cfg.siteUrl;
        NODE_ENV = "production";
      };

      serviceConfig = {
        ExecStart = lib.getExe cfg.package;
        Restart = "on-failure";
        RestartSec = "5s";

        DynamicUser = true;
        StateDirectory = cfg.stateDir;
        StateDirectoryMode = "0750";

        EnvironmentFile = lib.mkIf (cfg.environmentFile != null) [ cfg.environmentFile ];

        # Hardening — Nitro/Node only need outbound network and the state dir.
        NoNewPrivileges = true;
        PrivateTmp = true;
        PrivateDevices = true;
        ProtectSystem = "strict";
        ProtectHome = true;
        ProtectKernelTunables = true;
        ProtectKernelModules = true;
        ProtectKernelLogs = true;
        ProtectControlGroups = true;
        ProtectClock = true;
        ProtectHostname = true;
        ProtectProc = "invisible";
        RestrictNamespaces = true;
        RestrictRealtime = true;
        RestrictSUIDSGID = true;
        LockPersonality = true;
        # V8's JIT needs writable+executable pages, so leaving this on crashes
        # Node with SIGTRAP at startup.
        MemoryDenyWriteExecute = false;
        SystemCallArchitectures = "native";
        SystemCallFilter = [
          "@system-service"
          "~@privileged"
          "~@resources"
        ];
        RestrictAddressFamilies = [
          "AF_UNIX"
          "AF_INET"
          "AF_INET6"
        ];
        CapabilityBoundingSet = [ "" ];
        AmbientCapabilities = [ "" ];
        UMask = "0077";
      };
    };

    networking.firewall = lib.mkIf cfg.openFirewall {
      allowedTCPPorts = [ cfg.port ];
    };
  };
}
