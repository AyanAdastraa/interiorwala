"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Reusable styles
const inputClass = "w-full border border-[#E8E4DE] py-3 px-4 bg-white text-[#1A1A1A] focus:outline-none focus:border-[#C9A96E] transition-colors text-sm";
const labelClass = "block text-[11px] tracking-[0.15em] uppercase text-[#6B6B6B] mb-2";
const btnPrimary = "bg-[#1A1A1A] text-[#FAF7F2] px-6 py-3 text-[12px] tracking-[0.15em] uppercase hover:bg-[#C9A96E] transition-colors duration-300 disabled:opacity-50";
const btnDanger = "bg-red-50 text-red-600 border border-red-200 px-4 py-2 text-[11px] tracking-[0.1em] uppercase hover:bg-red-600 hover:text-white transition-colors duration-300";
const btnSecondary = "border border-[#E8E4DE] text-[#6B6B6B] px-4 py-2 text-[11px] tracking-[0.1em] uppercase hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-colors duration-300";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [token, setToken] = useState('');

  // Data lists
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [gallery, setGallery] = useState([]);

  // Form states
  const [productForm, setProductForm] = useState({ name: '', category: '', description: '', price: '' });
  const [projectForm, setProjectForm] = useState({ title: '', description: '', clientName: '' });
  const [editingId, setEditingId] = useState(null);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const t = localStorage.getItem('adminToken');
    if (!t) { router.push('/admin/login'); return; }
    setToken(t);
  }, [router]);

  const authHeaders = useCallback(() => ({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }), [token]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Fetch all data
  const fetchAll = useCallback(async () => {
    if (!token) return;
    try {
      const [p, pr, g] = await Promise.all([
        fetch('/api/products').then(r => r.json()),
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/gallery').then(r => r.json()),
      ]);
      if (Array.isArray(p)) setProducts(p);
      if (Array.isArray(pr)) setProjects(pr);
      if (Array.isArray(g)) setGallery(g);
    } catch (e) { /* silent fallback */ }
  }, [token]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // File upload helper
  const uploadFiles = async () => {
    if (!files.length) return [];
    const urls = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        urls.push(data.url);
      }
    }
    return urls;
  };

  // PRODUCTS
  const submitProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const uploadedUrls = await uploadFiles();
      const payload = { ...productForm, price: Number(productForm.price) || 0, images: uploadedUrls.length ? uploadedUrls : [] };

      if (editingId) {
        const existing = products.find(p => p.id === editingId);
        if (!uploadedUrls.length && existing) payload.images = existing.images;
        await fetch(`/api/products/${editingId}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(payload) });
        showMessage('Product updated.');
      } else {
        await fetch('/api/products', { method: 'POST', headers: authHeaders(), body: JSON.stringify(payload) });
        showMessage('Product created.');
      }
      setProductForm({ name: '', category: '', description: '', price: '' });
      setEditingId(null); setFiles([]);
      fetchAll();
    } catch (e) { showMessage('Error saving product.', 'error'); }
    setLoading(false);
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`/api/products/${id}`, { method: 'DELETE', headers: authHeaders() });
    showMessage('Product deleted.'); fetchAll();
  };

  const editProduct = (p) => {
    setProductForm({ name: p.name, category: p.category, description: p.description || '', price: p.price || '' });
    setEditingId(p.id); setActiveTab('products'); window.scrollTo(0, 0);
  };

  // PROJECTS
  const submitProject = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const uploadedUrls = await uploadFiles();
      const payload = { ...projectForm, afterImages: uploadedUrls.length ? uploadedUrls : [] };

      if (editingId) {
        const existing = projects.find(p => p.id === editingId);
        if (!uploadedUrls.length && existing) payload.afterImages = existing.afterImages;
        await fetch(`/api/projects/${editingId}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(payload) });
        showMessage('Project updated.');
      } else {
        await fetch('/api/projects', { method: 'POST', headers: authHeaders(), body: JSON.stringify(payload) });
        showMessage('Project created.');
      }
      setProjectForm({ title: '', description: '', clientName: '' });
      setEditingId(null); setFiles([]);
      fetchAll();
    } catch (e) { showMessage('Error saving project.', 'error'); }
    setLoading(false);
  };

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE', headers: authHeaders() });
    showMessage('Project deleted.'); fetchAll();
  };

  const editProject = (p) => {
    setProjectForm({ title: p.title, description: p.description || '', clientName: p.clientName || '' });
    setEditingId(p.id); setActiveTab('projects'); window.scrollTo(0, 0);
  };

  // GALLERY
  const submitGallery = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const uploadedUrls = await uploadFiles();
      for (const url of uploadedUrls) {
        const isVideo = url.includes('/video/') || files[0]?.type?.startsWith('video/');
        const mediaUrl = url;
        await fetch('/api/gallery', {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ mediaUrl: url, type: isVideo ? 'video' : 'image' }),
        });
      }
      showMessage(`${uploadedUrls.length} item(s) added to gallery.`);
      setFiles([]); fetchAll();
    } catch (e) { showMessage('Error uploading to gallery.', 'error'); }
    setLoading(false);
  };

  const deleteGallery = async (id) => {
    if (!confirm('Delete this gallery item?')) return;
    await fetch(`/api/gallery/${id}`, { method: 'DELETE', headers: authHeaders() });
    showMessage('Gallery item deleted.'); fetchAll();
  };

  const handleLogout = () => { localStorage.removeItem('adminToken'); router.push('/admin/login'); };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'products', label: 'Products' },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">

      {/* Header */}
      <header className="bg-white border-b border-[#E8E4DE] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center h-16">
          <span className="text-base tracking-[0.3em] uppercase font-medium text-[#1A1A1A]">Stract Admin</span>
          <button onClick={handleLogout} className="text-[11px] tracking-[0.15em] uppercase text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">Logout</button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row gap-8">

        {/* Sidebar */}
        <aside className="w-full md:w-56 flex-shrink-0">
          <nav className="flex md:flex-col gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setEditingId(null); }}
                className={`px-4 py-3 text-left text-[12px] tracking-[0.1em] uppercase transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#1A1A1A] text-[#FAF7F2]'
                    : 'text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0">

          {/* Message Toast */}
          {message.text && (
            <div className={`mb-6 p-4 text-sm border ${message.type === 'error' ? 'bg-red-50 border-red-200 text-red-600' : 'bg-[#C9A96E]/10 border-[#C9A96E]/30 text-[#A88B4A]'}`}>
              {message.text}
            </div>
          )}

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-3xl font-serif text-[#1A1A1A] mb-8">Dashboard</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                {[
                  { label: 'Products', count: products.length },
                  { label: 'Projects', count: projects.length },
                  { label: 'Gallery Items', count: gallery.length },
                ].map(s => (
                  <div key={s.label} className="bg-white border border-[#E8E4DE] p-8">
                    <p className="text-4xl font-serif text-[#1A1A1A] mb-2">{s.count}</p>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#6B6B6B]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {activeTab === 'products' && (
            <div>
              <h2 className="text-3xl font-serif text-[#1A1A1A] mb-8">{editingId ? 'Edit Product' : 'Add Product'}</h2>

              <form onSubmit={submitProduct} className="bg-white border border-[#E8E4DE] p-8 mb-12 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className={labelClass}>Name</label><input value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className={inputClass} required /></div>
                  <div><label className={labelClass}>Category</label><input value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} className={inputClass} required /></div>
                </div>
                <div><label className={labelClass}>Description</label><textarea value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} className={`${inputClass} h-24 resize-none`} required /></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className={labelClass}>Price</label><input type="number" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} className={inputClass} /></div>
                  <div><label className={labelClass}>Images</label><input type="file" multiple accept="image/*" onChange={e => setFiles(Array.from(e.target.files))} className="text-sm text-[#6B6B6B] file:mr-4 file:py-2 file:px-4 file:border file:border-[#E8E4DE] file:text-[11px] file:uppercase file:tracking-wider file:bg-white file:text-[#1A1A1A] hover:file:bg-[#1A1A1A] hover:file:text-white file:transition-colors file:cursor-pointer" /></div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={loading} className={btnPrimary}>{loading ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}</button>
                  {editingId && <button type="button" onClick={() => { setEditingId(null); setProductForm({ name: '', category: '', description: '', price: '' }); }} className={btnSecondary}>Cancel</button>}
                </div>
              </form>

              <h3 className="text-xl font-serif text-[#1A1A1A] mb-6">All Products ({products.length})</h3>
              <div className="space-y-3">
                {products.map(p => (
                  <div key={p.id} className="bg-white border border-[#E8E4DE] p-5 flex items-center gap-5">
                    {p.images?.[0] && <div className="relative w-16 h-16 flex-shrink-0 bg-[#F5F0EB]"><Image src={p.images[0]} alt={p.name} fill className="object-cover" /></div>}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1A1A1A] truncate">{p.name}</p>
                      <p className="text-[11px] text-[#6B6B6B] uppercase tracking-wider">{p.category} {p.price ? `· $${p.price}` : ''}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => editProduct(p)} className={btnSecondary}>Edit</button>
                      <button onClick={() => deleteProduct(p.id)} className={btnDanger}>Delete</button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && <p className="text-[#6B6B6B] text-sm py-8 text-center">No products yet. Create your first one above.</p>}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div>
              <h2 className="text-3xl font-serif text-[#1A1A1A] mb-8">{editingId ? 'Edit Project' : 'Add Project'}</h2>

              <form onSubmit={submitProject} className="bg-white border border-[#E8E4DE] p-8 mb-12 space-y-5">
                <div><label className={labelClass}>Title</label><input value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} className={inputClass} required /></div>
                <div><label className={labelClass}>Description</label><textarea value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} className={`${inputClass} h-24 resize-none`} /></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className={labelClass}>Client Name</label><input value={projectForm.client_name} onChange={e => setProjectForm({...projectForm, client_name: e.target.value})} className={inputClass} /></div>
                  <div><label className={labelClass}>Images / Videos</label><input type="file" multiple accept="image/*,video/*" onChange={e => setFiles(Array.from(e.target.files))} className="text-sm text-[#6B6B6B] file:mr-4 file:py-2 file:px-4 file:border file:border-[#E8E4DE] file:text-[11px] file:uppercase file:tracking-wider file:bg-white file:text-[#1A1A1A] hover:file:bg-[#1A1A1A] hover:file:text-white file:transition-colors file:cursor-pointer" /></div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={loading} className={btnPrimary}>{loading ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}</button>
                  {editingId && <button type="button" onClick={() => { setEditingId(null); setProjectForm({ title: '', description: '', client_name: '' }); }} className={btnSecondary}>Cancel</button>}
                </div>
              </form>

              <h3 className="text-xl font-serif text-[#1A1A1A] mb-6">All Projects ({projects.length})</h3>
              <div className="space-y-3">
                {projects.map(p => (
                  <div key={p.id} className="bg-white border border-[#E8E4DE] p-5 flex items-center gap-5">
                    {p.afterImages?.[0] && <div className="relative w-16 h-16 flex-shrink-0 bg-[#F5F0EB]"><Image src={p.afterImages[0]} alt={p.title} fill className="object-cover" /></div>}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1A1A1A] truncate">{p.title}</p>
                      <p className="text-[11px] text-[#6B6B6B]">{p.clientName || 'No client specified'}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => editProject(p)} className={btnSecondary}>Edit</button>
                      <button onClick={() => deleteProject(p.id)} className={btnDanger}>Delete</button>
                    </div>
                  </div>
                ))}
                {projects.length === 0 && <p className="text-[#6B6B6B] text-sm py-8 text-center">No projects yet.</p>}
              </div>
            </div>
          )}

          {/* GALLERY */}
          {activeTab === 'gallery' && (
            <div>
              <h2 className="text-3xl font-serif text-[#1A1A1A] mb-8">Upload Media</h2>

              <form onSubmit={submitGallery} className="bg-white border border-[#E8E4DE] p-8 mb-12">
                <div className="mb-5">
                  <label className={labelClass}>Select Files</label>
                  <input type="file" multiple accept="image/*,video/*" onChange={e => setFiles(Array.from(e.target.files))} className="text-sm text-[#6B6B6B] file:mr-4 file:py-2 file:px-4 file:border file:border-[#E8E4DE] file:text-[11px] file:uppercase file:tracking-wider file:bg-white file:text-[#1A1A1A] hover:file:bg-[#1A1A1A] hover:file:text-white file:transition-colors file:cursor-pointer" required />
                </div>
                <button type="submit" disabled={loading} className={btnPrimary}>{loading ? 'Uploading...' : 'Upload to Gallery'}</button>
              </form>

              <h3 className="text-xl font-serif text-[#1A1A1A] mb-6">Gallery ({gallery.length})</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map(item => (
                  <div key={item.id} className="relative group bg-white border border-[#E8E4DE] overflow-hidden">
                    <div className="relative w-full aspect-square">
                      <Image src={item.mediaUrl} alt={item.title || 'Gallery'} fill className="object-cover" />
                    </div>
                    <button
                      onClick={() => deleteGallery(item.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-red-600 text-white w-7 h-7 flex items-center justify-center text-xs transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {gallery.length === 0 && <p className="text-[#6B6B6B] text-sm py-8 col-span-full text-center">No gallery items yet.</p>}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
