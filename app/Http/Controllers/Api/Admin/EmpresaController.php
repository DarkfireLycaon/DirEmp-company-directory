<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Empresa;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

use function Psy\debug;

class EmpresaController extends Controller
{
    //
    public function index(){
        
        $data = Empresa::orderBy("orden")->get(["id", "nombre"]);
  
        return response()->json($data, 200);
    }
    public function store(Request $request){
    //validacion
    $data = new Empresa($request->all());
    $data->nombre = $request->nombre;
    $data->nombre = $request->nombre;
    $data->telefono = $request->telefono;
    $data->orden = $request->orden;
    $data->email = $request->email;
    $data->descripcion = $request->descripcion;
    $data->categoria_id = $request->categoria_id;
    $data->website = $request->website;
    $data->direccion = $request->direccion;
    $data->tiktok = $request->tiktok;
    $data->facebook= $request->facebook;
    $data->youtube = $request->youtube;
    //upload image
    if($request->urlfoto){
        $img = $request->urlfoto;
        //process
        $folderPath = "img/empresa/";
        $image_parts = explode(";base64,", $img);
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];
        $image_base64 = base64_decode($image_parts[1]);
        $file = $folderPath . Str::slug($request->nombre) . '.' .$image_type;
        file_put_contents(public_path($file), $image_base64);

        $data->urlfoto = Str::slug($request->nombre) . '.' .$image_type;
    }
    
    
    $data->user_id = Auth::id();
    
    $data->save();
    return response()->json($data, 200);
    }
    public function show($id){
     $data = Empresa::find($id);
     return response()->json($data, 200);
    }
    public function update(Request $request, $id){
        $data = Empresa::find($id);
        
        $data->nombre = $request->nombre;
        $data->telefono = $request->telefono;
        $data->orden = $request->orden;
        $data->email = $request->email;
        $data->descripcion = $request->descripcion;
        $data->categoria_id = $request->categoria_id;
        $data->website = $request->website;
        $data->direccion = $request->direccion;
        $data->tiktok = $request->tiktok;
        $data->facebook= $request->facebook;
        $data->youtube = $request->youtube;
        


        

        if($request->urlfoto){
            $img = $request->urlfoto;
            //process
            $folderPath = "img/empresa/";
            $image_parts = explode(";base64,", $img);
            $image_type_aux = explode("image/", $image_parts[0]);
            $image_type = $image_type_aux[1];
            $image_base64 = base64_decode($image_parts[1]);
            $file = $folderPath . Str::slug($request->nombre) . '.' .$image_type;
            file_put_contents(public_path($file), $image_base64);
    
            $data->urlfoto = Str::slug($request->nombre) . '.' .$image_type;
        }
        
        $data->save();
     return response()->json($data, 200);
    }
    public function destroy($id){
     $data = Empresa::find($id);
     $data->delete();
     return response()->json("Deleted", 200);
    }
}
