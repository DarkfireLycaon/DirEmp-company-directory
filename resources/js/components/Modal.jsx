import React, { useEffect, useState } from 'react'
import './Modal.css'
import Config from '../Config'

const Modal = ({datamodal, close}) => {
  const [comments, setComments] = useState([]); // Para almacenar los comentarios
  const [commentText, setCommentText] = useState(""); // Para almacenar el texto del nuevo comentario
  const[userId, setUserId] = useState("");
  const openLink = (url) => {
    // Verificar si la URL comienza con http:// o https://
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://' + url;  // Si no tiene el prefijo, se le añade
    }
    window.open(url, '_blank', 'noreferrer');
  };
  
  const incrementVisit = async () => {
    try {
      await Config.incrementVisit(datamodal.id); // Llamar a la API para incrementar las visitas
    } catch (error) {
      console.error('Error al incrementar las visitas:', error);
    }
  };
 

  useEffect(() => {
    getComentarios();
    incrementVisit(); // Cada vez que se monte el modal, incrementamos la visita
    const storedUserId = localStorage.getItem('user_id'); // O usa tu método preferido para obtener el user_id
    setUserId(storedUserId);
  }, [datamodal.id]); // El efecto se ejecutará cuando `datamodal.id` cambie

  const getComentarios = async () => {
    try {
      const response = await Config.getComments(datamodal.id);
      setComments(response.data); // Actualiza la lista de comentarios
    } catch (error) {
      console.error("Error al obtener comentarios:", error);
    }
  };

  const deleteComentario = async (commentId) => {
    const isDelete = window.confirm("¿Eliminar comentario?");
    if (isDelete) {
      try {
        await Config.getCommentDelete(datamodal.id, commentId);
        getComentarios(); // Actualizar la lista de comentarios
      } catch (error) {
        console.error("Error al eliminar el comentario:", error);
      }
    }
  };

  const addComentario = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
  
    try {
      // Enviar el comentario y el ID de la empresa sin el `user_id`, ya que el backend lo obtiene automáticamente
      const response = await Config.getCommentStore(datamodal.id, { comment: commentText });
  
      // Si la respuesta es exitosa, limpia el campo de comentario y vuelve a cargar los comentarios
      setCommentText(""); // Limpiar el campo de comentario
      getComentarios(); // Obtener los comentarios nuevamente
    } catch (error) {
      console.error("Error al agregar comentario:", error);
    }
  };

  return (
    <div className='modal_bg'>
      <div className="modal_content">
        <div className="modal_body">
          <img src={`/img/empresa/${datamodal.urlfoto}`} loading='lazy' className='mx-auto d-block rounded-pill p-2 shadow' width={150} height={150} />
          <h1 className='text-center'>{datamodal.nombre}</h1>
          <p>{datamodal.descripcion}</p>
          <ul>
            <li className='list-group-item'>Phone: <b>{datamodal.telefono}</b></li>
            <li className='list-group-item'>Email: <b>{datamodal.email}</b></li>
            <li className='list-group-item'>Address: <b>{datamodal.direccion}</b></li>
          </ul>
          <div className='container text-center mt-3'>
            <div className='btn-group '>
              { datamodal.facebook && <button className='btn btn-secondary btn-sm mx-2' onClick={() => openLink(datamodal.facebook)}>Facebook</button> }
              {datamodal.tiktok && <button className='btn btn-secondary btn-sm mx-2' onClick={() => openLink(datamodal.tiktok)}>Tiktok</button>}
              {datamodal.youtube && <button className='btn btn-secondary btn-sm mx-2' onClick={() => openLink(datamodal.youtube)}>Youtube</button>}
              {datamodal.website && <button className='btn btn-secondary btn-sm mx-2' onClick={() => openLink(datamodal.website)}>Website</button>}
            </div>
          </div>

          {/* SECCIÓN DE COMENTARIOS */}
          <div className="comments-section">
            <h3>Comments</h3>

            {/* Mostrar comentarios */}
            {Array.isArray(comments) && comments.length > 0 ? (
  comments.map((comment) => (
    <div key={comment.id} className="comment">
      <div className='square-container  mt-2 mb-2 '>
      <strong>{comment.user.name}:</strong>
      <p className='mb-2'>{comment.comment}</p>
      <button
          className="btn btn-danger btn-sm"
          onClick={() => deleteComentario(comment.id)}
        >
          Delete
        </button>
      </div>
      
    </div>
  ))
) : (
  <p>No comments yet.</p>
)}
           
            {/* Formulario para agregar comentarios */}
            <form  onSubmit={addComentario} className='square-container  mt-2 mb-2'>
              <textarea
                value={commentText} // Usar el estado `commentText`
                onChange={(e) => setCommentText(e.target.value)} // Cambiar el valor del comentario
                placeholder="Write a comment..."
                required
                className=' text-black'
              />
              <button type="submit" className="btn btn-primary btn-sm">Enviar</button>
            </form>
          </div>
        </div>

        <div className="modal_footer text-center">
          <button onClick={() => close(false)} className='btn btn-primary mt-3'>Cerrar</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
