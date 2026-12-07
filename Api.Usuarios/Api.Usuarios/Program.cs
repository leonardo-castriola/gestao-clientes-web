using Api.Usuarios.Application.Helpers;
using Api.Usuarios.Application.Services;
using Api.Usuarios.Infrastructure.Contexts;
using Api.Usuarios.Infrastructure.Repositories;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddScoped<DataContext>();
builder.Services.AddScoped<UsuarioRepository>();
builder.Services.AddScoped<PerfilRepository>();
builder.Services.AddSingleton(_ => new JwtTokenHelper(builder.Configuration["Jwt:Key"]));
builder.Services.AddScoped<UsuarioService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("DefaultPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.MapOpenApi();

app.MapScalarApiReference(options => options.WithTheme(ScalarTheme.BluePlanet));

app.UseCors("DefaultPolicy");

app.MapControllers();

app.Run();
