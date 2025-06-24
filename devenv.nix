{
  pkgs,
  lib,
  config,
  inputs,
  ...
}:

{
  name = "todoo.day";
  packages = with pkgs; [
    pkgs.nodejs_22
    pkgs.railway
  ];

  dotenv.enable = true;

  services.postgres = {
    enable = true;
    package = pkgs.postgresql_16;
  };
}
