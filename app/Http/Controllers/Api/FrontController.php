<?php

namespace App\Http\Controllers\Api;
use App\Models\Comment;
use App\Models\Empresa;
use App\Models\Categoria;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class FrontController extends Controller
{
    public function empresas(Request $request){
        $data = Empresa::orderByDesc("visitas")->take($request->quantity)->get();
        return response()->json($data, 200);
    }
    public function search(Request $request){
        $data = Empresa::where("nombre", "like", $request->text. "%")->get();
        return response()->json($data, 200);
    }
    public function categorias(){
        $data = Categoria::get();
        return response()->json($data, 200);
    }
    public function categoria($slug){
        $data = [];
        $categoria = Categoria::whereSlug($slug)->first();
        if(!empty($categoria))
        $data = [
    'categoria' => $categoria,
    'empresas' => $categoria->empresas
        ];
        return response()->json($data, 200);

    }
    public function incrementVisits($companyId)
    {
        try {
            $company = Empresa::findOrFail($companyId); // Encuentra la empresa por ID
    
            // Asegúrate de que el campo `visitas` exista en la base de datos
            $company->increment('visitas'); // Incrementa el contador de visitas
    
            return response()->json([
                'success' => true,
                'message' => 'Visita incrementada exitosamente.'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al incrementar las visitas: ' . $e->getMessage()
            ]);
        }
    }
    public function index(Request $request, $companyId)
    {
        
        $company = Empresa::findOrFail($companyId);
        // Filtra los comentarios solo para la empresa indicada
        $comments = Comment::where('empresa_id', $companyId) // Filtra por empresa
            ->with('user:id,name') // Cargar solo el id y nombre del usuario
            ->orderBy('created_at', 'desc') // Ordenar por fecha de creación
            ->get(['id', 'comment', 'user_id', 'empresa_id', 'created_at']);
        
        return response()->json($comments, 200); // Asegúrate de que esto devuelve un arreglo
    }
    public function store(Request $request, $companyId)
    {
        $request->validate([
            'comment' => 'required|string|max:255',
        ]);
      
        $company = Empresa::findOrFail($companyId);
        $comment = new Comment();
        $comment->user_id = Auth::id();  // El usuario que está autenticado
        $comment->comment = $request->comment;
        $comment->empresa_id = $companyId;

        $comment->save();
    
        // Devolver el comentario creado con el nombre del usuario
        $comment->load('user:id,name'); // Cargar el nombre del usuario
        return response()->json([
            'success' => true,
            'comment' => $comment,
            'message' => 'Comentario agregado exitosamente.'
        ], 201);
    }
    public function update(Request $request, $id)
    {
        $comment = Comment::find($id);
    
        // Verificar si el comentario existe
        if (!$comment) {
            return response()->json([
                'success' => false,
                'message' => 'Comentario no encontrado.'
            ], 404);
        }
    
        // Verificar si el usuario autenticado es el dueño del comentario
        if ($comment->user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'No tienes permiso para editar este comentario.'
            ], 403);
        }
    
        // Validar la entrada
        $request->validate([
            'comment' => 'required|string|max:255',
        ]);
    
        // Actualizar el comentario
        $comment->comment = $request->comment;
        $comment->save();
    
        // Devolver el comentario actualizado
        return response()->json([
            'success' => true,
            'comment' => $comment,
            'message' => 'Comentario actualizado exitosamente.'
        ], 200);
    }
    public function destroy($companyId, $commentId)
{
    // Buscar el comentario por su ID
    $comment = Comment::find($commentId);
    
    // Verificar si el comentario existe
    if (!$comment) {
        return response()->json([
            'success' => false,
            'message' => 'Comentario no encontrado.'
        ], 404);
    }

    // Verificar si el usuario autenticado es el dueño del comentario
    if ($comment->user_id !== Auth::id()) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para eliminar este comentario.'
        ], 403);
    }

    // Eliminar el comentario
    $comment->delete();

    return response()->json([
        'success' => true,
        'message' => 'Comentario eliminado exitosamente.'
    ], 200);
}

}

