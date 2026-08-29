# Variáveis
BACKEND_DIR=backend
FRONTEND_DIR=frontend

.PHONY: help install dev build clean

help:
	@echo "Comandos disponíveis:"
	@echo "  make install     - Instala dependências (npm e dotnet restore)"
	@echo "  make dev         - Roda API e Angular em paralelo"
	@echo "  make build       - Gera os arquivos de produção"
	@echo "  make clean       - Remove arquivos binários e temporários"

install:
	cd $(FRONTEND_DIR) && npm install
	cd $(BACKEND_DIR) && dotnet restore

dev:
	# Roda o backend em background e o frontend no terminal atual
	cd $(BACKEND_DIR) && dotnet watch run & 
	cd $(FRONTEND_DIR) && ng serve --open

build:
	cd $(BACKEND_DIR) && dotnet publish -c Release
	cd $(FRONTEND_DIR) && ng build --configuration production

clean:
	@echo "Limpando arquivos executáveis e temporários..."
	# Limpeza do Backend ASP.NET Core 8
	-cd $(BACKEND_DIR) && dotnet clean
	-rm -rf $(BACKEND_DIR)/bin $(BACKEND_DIR)/obj
	# Limpeza do Frontend Angular 17
	-rm -rf $(FRONTEND_DIR)/dist $(FRONTEND_DIR)/.angular
	@echo "Limpeza concluída!"