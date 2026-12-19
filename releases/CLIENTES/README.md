# Carpeta de Clientes — Red Lion MenuSync

Guarda aquí una subcarpeta por cada restaurante al que le entregues un menú personalizado ("traje a la medida"):

```text
releases/
├── FLEX/
│   └── redlion-menusync-FLEX-v1.0.0.zip
├── ONE/
│   └── redlion-menusync-ONE-v1.0.0.zip
└── CLIENTES/
    └── nombre-del-restaurante/
        ├── edicion.txt        (FLEX o ONE + fecha + dominio)
        ├── logo-original.png
        ├── menu-backup.json
        └── facturas/
```

Los archivos `.zip` están ignorados en Git para mantener el repositorio ligero, pero siempre puedes regenerarlos con:

```bash
npm run release:all
```
