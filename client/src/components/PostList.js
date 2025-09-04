import React from 'react';
import PostItem from './PostItem';

export default function PostList({ posts, onUpdate, onDelete }) {
  if (!posts || posts.length === 0) {
    return <p>No posts yet. Create your first one! 🎉</p>;
  }

  return (
    <div>
      {posts.map((p) => (
        <PostItem
          key={p._id || p.id}
          post={p}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
