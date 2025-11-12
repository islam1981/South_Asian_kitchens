import React, { useState, useMemo } from 'react';
import { Post, Category } from './types';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import PostCard from './components/PostCard';
import PostDetail from './components/PostDetail';
import PostForm from './components/PostForm';

// Sample Data
const initialPosts: Post[] = [
  {
    id: '1',
    title: 'The Miraculous Masoor Dal',
    content: `## The Humble Lentil
Masoor Dal, or red lentil, is a staple in every South Asian kitchen. Its quick cooking time and earthy flavor make it a go-to for weeknight meals. It doesn't require soaking and transforms into a creamy, comforting soup-like consistency when cooked.

### Culinary Uses
Primarily used in dal recipes, it can be tempered with spices like cumin, mustard seeds, and dried red chilies. It's also used in soups, stews, and even savory pancakes. Its versatility is truly its strength.

### Flavor and Nutrition
With a mild, slightly sweet flavor, Masoor Dal is packed with protein, fiber, and essential minerals, making it a powerhouse of nutrition.
    `,
    category: Category.DALS,
    imageUrl: 'https://picsum.photos/id/28/800/600',
    createdAt: new Date('2023-10-26T10:00:00Z').toISOString(),
  },
  {
    id: '2',
    title: 'Basmati: The Aromatic King of Rice',
    content: `## A Grain Above Others
Basmati rice, with its long, slender grains and distinct nutty aroma, is reserved for special occasions across South Asia. From biryanis to pulaos, its presence elevates any meal. The grains elongate to twice their size when cooked and remain separate and fluffy.

### Cooking Perfection
The key to perfect Basmati is to soak it for at least 30 minutes before cooking. This allows the grains to absorb water and cook evenly without breaking.

### Cultural Significance
It is often the centerpiece of festive meals, symbolizing celebration and hospitality. No wedding feast or grand dinner is complete without a dish made from this premium rice.
    `,
    category: Category.RICE,
    imageUrl: 'https://picsum.photos/id/431/800/600',
    createdAt: new Date('2023-10-25T14:30:00Z').toISOString(),
  },
   {
    id: '3',
    title: 'Turmeric: The Golden Spice',
    content: `## More Than Just Color
Known for its vibrant yellow hue, turmeric is a foundational spice in South Asian cooking. Its warm, bitter taste provides a unique depth to curries and vegetable dishes. But its use extends far beyond the kitchen.

### Health and Wellness
For centuries, turmeric has been used in Ayurvedic medicine for its anti-inflammatory and antioxidant properties. A pinch in warm milk is a common home remedy for colds and sore throats.

### Culinary Harmony
It pairs beautifully with other spices like cumin, coriander, and ginger. A small amount is often all that's needed to impart its beautiful color and flavor.`,
    category: Category.SPICES,
    imageUrl: 'https://picsum.photos/id/145/800/600',
    createdAt: new Date('2023-10-24T09:00:00Z').toISOString(),
  },
];

type View = 'list' | 'detail' | 'form';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [currentView, setCurrentView] = useState<View>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const categories = Object.values(Category);

  const handleSavePost = (postData: Omit<Post, 'id' | 'createdAt'>) => {
    if (editingPost) {
      const updatedPost = { ...editingPost, ...postData };
      setPosts(posts.map(p => p.id === editingPost.id ? updatedPost : p));
      setSelectedPost(updatedPost);
      setCurrentView('detail');
      setEditingPost(null);
    } else {
      const newPost: Post = {
        ...postData,
        id: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      setPosts([newPost, ...posts]);
      setCurrentView('list');
    }
  };

  const handleSelectPost = (post: Post) => {
    setSelectedPost(post);
    setCurrentView('detail');
  };
  
  const handleBackToList = () => {
    setSelectedPost(null);
    setEditingPost(null);
    setCurrentView('list');
  };

  const handleNewPostClick = () => {
    setEditingPost(null);
    setCurrentView('form');
  };
  
  const handleEditPost = (post: Post) => {
      setEditingPost(post);
      setCurrentView('form');
  };

  const handleCancelForm = () => {
    if (editingPost) {
        setCurrentView('detail');
        setEditingPost(null);
    } else {
        setCurrentView('list');
    }
  };

  const handleDeletePost = (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      setPosts(posts.filter(p => p.id !== postId));
      if (currentView === 'detail' && selectedPost?.id === postId) {
        handleBackToList();
      }
    }
  };


  const filteredPosts = useMemo(() => {
    if (!selectedCategory) return posts;
    return posts.filter(post => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  const renderContent = () => {
    switch (currentView) {
      case 'form':
        return <PostForm onSavePost={handleSavePost} onCancel={handleCancelForm} postToEdit={editingPost} />;
      case 'detail':
        return selectedPost && <PostDetail post={selectedPost} onBack={handleBackToList} onDeletePost={handleDeletePost} onEditPost={handleEditPost} />;
      case 'list':
      default:
        return (
          <div className="container mx-auto p-4 md:p-8">
            <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} onSelectPost={handleSelectPost} onDeletePost={handleDeletePost} />
              ))}
            </div>
            {filteredPosts.length === 0 && (
                <div className="text-center py-16 text-brand-light-text">
                    <h2 className="text-2xl font-bold mb-2">No posts found</h2>
                    <p>Try selecting a different category or adding a new post!</p>
                </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Header onNewPost={handleNewPostClick} />
      <main>
        {renderContent()}
      </main>
      <footer className="text-center p-6 mt-12 text-sm text-brand-light-text border-t">
        <p>&copy; {new Date().getFullYear()} South Asian Pantry. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;