<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Empresa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{  public function index()
    {
        // Obtener todos los comentarios con el nombre del usuario
        $comments = Comment::with('user:id,name') // Cargar solo el id y el nombre del usuario
            ->orderBy('created_at', 'desc') // Ordenar por fecha de creación
            ->get(['id', 'comment', 'user_id', 'created_at']);
    
        return response()->json($comments, 200);
    }
    public function store(Request $request)
    {
        $request->validate([
            'comment' => 'required|string|max:255',
        ]);
    
        $comment = new Comment();
        $comment->user_id = Auth::id();  // El usuario que está autenticado
        $comment->comment = $request->comment;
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
    public function destroy($id)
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