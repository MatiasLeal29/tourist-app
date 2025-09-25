import React, { useState } from 'react';

export default function PointDetails({ point, user, onClose, onBack }) {
  const [comments, setComments] = useState(point.comments || []);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      text: newComment,
      user: user.name,
      userId: user.id,
      createdAt: new Date().toISOString()
    };

    const updatedComments = [...comments, comment];
    setComments(updatedComments);
    
    // Actualizar en localStorage
    const points = JSON.parse(localStorage.getItem('tourist_points') || '[]');
    const updatedPoints = points.map(p => 
      p.id === point.id ? { ...p, comments: updatedComments } : p
    );
    localStorage.setItem('tourist_points', JSON.stringify(updatedPoints));
    
    setNewComment('');
  };

  return (
    <div className="point-details">
      <div className="details-header">
        <button onClick={onBack} className="btn-back">← Volver</button>
        <h3>{point.name}</h3>
        <button onClick={onClose} className="btn-close">×</button>
      </div>

      <div className="details-content">
        <div className="point-info">
          <p><strong>Coordenadas:</strong> {point.lat.toFixed(4)}, {point.lng.toFixed(4)}</p>
          <p><strong>Creado:</strong> {new Date(point.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="comments-section">
          <h4>Comentarios ({comments.length})</h4>
          
          <div className="add-comment">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escribe tu comentario..."
              rows="3"
            />
            <button onClick={handleAddComment} className="btn-primary">
              Agregar Comentario
            </button>
          </div>

          <div className="comments-list">
            {comments.map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <strong>{comment.user}</strong>
                  <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                </div>
                <p>{comment.text}</p>
              </div>
            ))}
            
            {comments.length === 0 && (
              <p className="no-comments">No hay comentarios aún. ¡Sé el primero en comentar!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}