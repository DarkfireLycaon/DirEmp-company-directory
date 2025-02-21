<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('empresas', function (Blueprint $table) {
            $table->id();
            $table->string("nombre", 50);
            $table->string("email", 50)->unique();
            $table->string("telefono", 9);
            $table->string("direccion", 50);
            $table->string("website", 50)->nullable(); // Corregido
            $table->string("facebook", 50)->nullable(); // Corregido
            $table->string("youtube", 50)->nullable(); // Corregido
            $table->string("tiktok", 50)->nullable(); // Corregido
            $table->text("descripcion")->nullable(); // Corregido
            $table->string("urlfoto", 50)->nullable(); // Corregido
            $table->boolean("publicado")->default(0);
            $table->integer("orden")->default(1);
            $table->integer("visitas")->default(1);
            
            // Relación con categoría
            $table->foreignId("categoria_id")->constrained('categorias')->onUpdate('cascade')->onDelete('cascade');
            
            // Relación con usuario
            $table->foreignId("user_id")->constrained('users')->onUpdate('cascade')->onDelete('cascade');
            
            $table->timestamps();
        });
        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('empresas');
    }
};
