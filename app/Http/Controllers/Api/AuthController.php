<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;




class AuthController extends Controller
{
    public function register(Request  $request){
        $response = ["success"=> false];
        //validacion
        $validator =  Validator::make($request->all(),[
            'name' => 'required',
            'email' => 'required',
            'password' => 'required',
        ]);
        if($validator->fails()){
            $response = ["error"=> $validator->errors()];
            return response()->json($response, 422);
        }
       

        $input = $request->all();
        $input["password"] = bcrypt($input['password']);

        $user = User::create($input);
        $user->assignRole('client');

        $response['success'] = true;
        $response["token"] = $user->createToken("TokenName")->plainTextToken;
        
        return response()->json($response,200);
    }
    public function login(Request $request)
    {
        $response = ["success" => false];
    
        // Validación
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ]);
    
        if ($validator->fails()) {
            return response()->json(["error" => $validator->errors()], 422);
        }
    $user = User::where('email', $request->email)->first(); // Aquí definimos al usuario
        // Intentar autenticar al usuario
        if ($user && Hash::check($request->password, $user->password)) {
            // Autenticación exitosa, genera el token
            if (!$user->hasRole('client') && !$user->hasRole('admin')) {
                return response()->json(["error" => "Acceso no permitido"], 403);
            }
        
            $token = $user->createToken("TokenName")->plainTextToken;
        
            $response['success'] = true;
            $response['token'] = $token;
            $response['user'] = $user;
            $response['message'] = "Login exitoso";
        
            return response()->json($response, 200);
        }}
        public function logout(Request $request)
{
    // Elimina el token del usuario
    $request->user()->currentAccessToken()->delete();
   // Respuesta
   $response['success'] = true;
   $response['message'] = "Logged Out";
    return response()->json(['message' => 'Successfully logged out.']);

         
        
          
}
}
