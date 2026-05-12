<?php

namespace App\Http\Requests\Jugadores;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class StoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::check(); 
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'numeroIdentificacion' => 'required|integer|digits_between:6,11',
            'nombreCompleto' => 'required|string|max:255',
            'foto'=> 'nullable',            
            'fk_equipo' => 'required|exists:equipos,id|integer',            
            'cuerpoTecnico' => 'nullable|string|max:255',


        ];
    }

    /**
     * Get the validation messages that apply to the request.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [

            'numeroIdentificacion.required' => 'El campo número de identificación es requerido',
            'numeroIdentificacion.int' => 'El campo número de identificación debe ser de tipo entero',
            'numeroIdentificacion.digits_between' => 'El campo número de identificación debe tener entre 6 y 11 caracteres',



            'nombreCompleto.required' => 'El campo nombre completo es requerido',
            'nombreCompleto.string' => 'El campo nombre completo debe ser de tipo texto',
            'nombreCompleto.max' => 'El campo nombre completo debe tener máximo 255 caracteres',
            
            'fk_equipo.required' => 'El campo equipo es requerido',
            'fk_equipo.exists' => 'El campo equipo no existe',
            'fk_equipo.integer' => 'El campo equipo debe ser de tipo entero',              
            'cuerpoTecnico.string' => 'El campo cuerpo técnico debe ser de tipo texto',
            'cuerpoTecnico.max' => 'El campo cuerpo técnico debe tener máximo 255 caracteres',
            

        ];
    }	
}
