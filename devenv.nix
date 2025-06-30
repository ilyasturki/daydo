{
  pkgs,
  lib,
  config,
  inputs,
  ...
}:

{
  name = "daydo";
  packages = with pkgs; [
    pkgs.nodejs_22
    pkgs.railway
  ];

  dotenv.enable = true;

  services.postgres = {
    enable = true;
    package = pkgs.postgresql_16;
    listen_addresses = "127.0.0.1";
    port = 5432;
  };
}
