using System.Text;
using GeoVibes.API.Endpoints;
using GeoVibes.API.Mappings;
using GeoVibes.Core.Interfaces;
using GeoVibes.Core.Services;
using GeoVibes.Infrastructure.Data;
using GeoVibes.Infrastructure.Repositories;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// ─── Entity Framework Core con SQL Server ────────────────────────────────────
builder.Services.AddDbContext<GeoVibesContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// ─── Registro de Repositorios ─────────────────────────────────────────────────
builder.Services.AddScoped<IUsuarioRepository, UsuarioRepository>();
builder.Services.AddScoped<IPaisRepository, PaisRepository>();
builder.Services.AddScoped<ILugarRepository, LugarRepository>();
builder.Services.AddScoped<IFavoritoRepository, FavoritoRepository>();
builder.Services.AddScoped<IRutaRepository, RutaRepository>();

// ─── Registro de Servicios ────────────────────────────────────────────────────
builder.Services.AddScoped<IUsuarioService, UsuarioService>();
builder.Services.AddScoped<IPaisService, PaisService>();
builder.Services.AddScoped<IFavoritoService, FavoritoService>();
builder.Services.AddScoped<IRutaService, RutaService>();
builder.Services.AddScoped<ILugarService, LugarService>();

// ─── AutoMapper ───────────────────────────────────────────────────────────────
builder.Services.AddAutoMapper(
    typeof(UsuarioMappingProfile),
    typeof(PaisMappingProfile),
    typeof(FavoritoMappingProfile),
    typeof(RutaMappingProfile),
    typeof(LugarMappingProfile));

// ─── Autenticación JWT Bearer ─────────────────────────────────────────────────
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("La clave JWT no está configurada.");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer           = true,
            ValidateAudience         = true,
            ValidateLifetime         = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer              = builder.Configuration["Jwt:Issuer"],
            ValidAudience            = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey         = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
        };
    });

builder.Services.AddAuthorization();

// ─── CORS (para React Native / Web) ───────────────────────────────────────────
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// ─── OpenAPI / Swagger ────────────────────────────────────────────────────────
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title       = "GeoVibes API",
        Version     = "v1",
        Description = "API REST para la aplicación GeoVibes — exploración y turismo por América."
    });

    // Configuración de seguridad JWT en Swagger (Microsoft.OpenApi 2.x)
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name         = "Authorization",
        Type         = SecuritySchemeType.Http,
        Scheme       = "Bearer",
        BearerFormat = "JWT",
        In           = ParameterLocation.Header,
        Description  = "Ingresa el token JWT con el prefijo 'Bearer'. Ejemplo: Bearer eyJhbGciOi..."
    });

    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("Bearer", document)] = []
    });
});

var app = builder.Build();

// ─── Pipeline HTTP ────────────────────────────────────────────────────────────
// Swagger habilitado SIEMPRE (desarrollo y producción)
app.UseSwagger();
app.UseSwaggerUI();

// app.UseHttpsRedirection(); // Comentado para permitir tráfico HTTP en puerto 80 sin certificado SSL

app.UseCors("AllowAll");

// ─── Archivos estáticos del Frontend Web (wwwroot) ────────────────────────────
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthentication();
app.UseAuthorization();

// ─── Endpoints de la API ──────────────────────────────────────────────────────
app.MapUsuariosEndpoints();
app.MapPaisesEndpoints();
app.MapFavoritosEndpoints();
app.MapRutaEndpoints();
app.MapLugaresEndpoints();

// ─── Enrutamiento SPA / Expo Router (Rutas dinámicas y estáticas) ─────────────
app.MapFallbackToFile("/lugares/{*path}", "lugares/[paisId].html");
app.MapFallbackToFile("/detalle/{*path}", "detalle/[id].html");
app.MapFallbackToFile("/home", "home.html");
app.MapFallbackToFile("/login", "login.html");
app.MapFallbackToFile("/registro", "registro.html");
app.MapFallbackToFile("/favoritos", "favoritos.html");
app.MapFallbackToFile("/mi-ruta", "mi-ruta.html");
app.MapFallbackToFile("/perfil", "perfil.html");
app.MapFallbackToFile("/ajustes", "ajustes.html");
app.MapFallbackToFile("/editar-perfil", "editar-perfil.html");
app.MapFallbackToFile("{*path:nonfile}", "index.html");

app.Run();