{
  description = "A very basic flake";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
  };

  outputs = {
    self,
    nixpkgs,
  }: let
    # system should match the system you are running on
    system = "x86_64-linux";
  in {
    devShells."${system}".default = let
      pkgs = import nixpkgs {inherit system;};
    in
      pkgs.mkShell {
        packages = with pkgs; [
          postgresql
          nodejs
        ];

        shellHook = ''
          export PGDATA="$PWD/db"
          export PGHOST="$PGDATA"
          export PGDATABASE="initial"
          echo "hola"
          if ! [[ -d ./db ]]; then
            echo "creating database cluster..."
            mkdir "$PWD/db"
            initdb --set unix_socket_directories="$PWD/db" ./db
          fi
        '';
      };
  };
}
