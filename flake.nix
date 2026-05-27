{
  description = "DayDo — a simple, elegant daily task management app built with Nuxt 4";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs, ... }:
    let
      pkgs = nixpkgs.legacyPackages.x86_64-linux;
    in
    {
      packages.x86_64-linux = rec {
        daydo = pkgs.callPackage ./nix/package.nix { };
        default = daydo;
      };

      nixosModules = rec {
        daydo = import ./nix/module.nix { inherit self; };
        default = daydo;
      };
    };
}
