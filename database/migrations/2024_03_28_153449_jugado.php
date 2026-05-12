<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema; 

return new class extends Migration
{ 
    public function up(): void
    {
        Schema::create('jugadores', function (Blueprint $table) {
            $table->id();   
            $table->integer('numeroIdentificacion')->unsigned()->comment('Debe estar entre 1 y 11');       
            $table->string('nombreCompleto');    
            $table->string('foto')->nullable();        
            $table->unsignedBigInteger('fk_equipo');
            $table->foreign('fk_equipo')
            ->references('id')
            ->on('equipos')
            ->onDelete('cascade');
            $table->string('cuerpoTecnico')->nullable();
            $table->boolean('estado')->default(true)->comment('1 para activo, 0 para inactivo');
            $table->timestamps(false);  
   

        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jugadores');
    }
};
 