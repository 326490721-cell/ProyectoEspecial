# Actualizar FrickSixArcade desde la terminal

1. Abre PowerShell o la terminal de VS Code.
2. Ve a la carpeta del proyecto:

   ```powershell
   cd C:\xampp\htdocs\FrickSixArcade
   ```

3. Descarga los cambios más recientes de GitHub:

   ```powershell
   git pull
   ```

Si Git indica que hay cambios locales que impiden la actualización, guarda o confirma esos cambios antes de volver a ejecutar `git pull`. No uses `git reset` para forzar la actualización: podrías perder tu trabajo.
