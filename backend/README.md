# Backend setup (Laravel 11 + MySQL) - works in VS Code / Visual Studio
1. composer create-project laravel/laravel moe-staff-api && cd moe-staff-api
2. php artisan install:api            (installs Sanctum)
3. Copy this folder's app/, database/ and routes/api.php over the project.
4. In .env set DB_CONNECTION=mysql, DB_DATABASE=moe_staff_returns, DB_USERNAME, DB_PASSWORD
5. In app/Models/User.php add `use Laravel\Sanctum\HasApiTokens;` + `use HasApiTokens;`
   and add 'role','district_id' to $fillable.
6. php artisan migrate --seed
7. php artisan serve --host=0.0.0.0     -> API at http://YOUR-PC-IP:8000/api
Default login: hr@moe.gov.zm / ChangeMe@123 (change immediately)
