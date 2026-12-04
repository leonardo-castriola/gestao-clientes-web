FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY . .
RUN rm -rf bin obj && dotnet publish "Api.Clientes.csproj" -c Release -o /app/publish -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .

USER app
EXPOSE 8081
ENTRYPOINT ["dotnet", "Api.Clientes.dll", "--urls", "http://0.0.0.0:8081"]