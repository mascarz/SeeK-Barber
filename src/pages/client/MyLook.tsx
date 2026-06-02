import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, Star, Trash2, Image as ImageIcon } from 'lucide-react'
import { useAppContext } from '../../App'
import { ClientGalleryPhoto } from '../../App'

export default function ClientMyLook() {
  const { currentClientId, clientGallery, dispatch } = useAppContext()
  const [showUpload, setShowUpload] = useState(false)
  const [newPhotoUrl, setNewPhotoUrl] = useState('')
  const [newPhotoCaption, setNewPhotoCaption] = useState('')

  const photos = clientGallery.filter(p => p.client_id === currentClientId)
  const favorites = photos.filter(p => p.is_favorite)
  const others = photos.filter(p => !p.is_favorite)

  const handleAddPhoto = () => {
    if (!newPhotoUrl || !currentClientId) return
    const newPhoto: ClientGalleryPhoto = {
      id: Date.now().toString(),
      client_id: currentClientId,
      image_url: newPhotoUrl,
      caption: newPhotoCaption,
      is_favorite: false,
      uploaded_at: new Date().toISOString()
    }
    dispatch({ type: 'ADD_CLIENT_GALLERY_PHOTO', payload: newPhoto })
    setNewPhotoUrl('')
    setNewPhotoCaption('')
    setShowUpload(false)
  }

  const toggleFavorite = (photo: ClientGalleryPhoto) => {
    dispatch({
      type: 'UPDATE_CLIENT_GALLERY_PHOTO',
      payload: { ...photo, is_favorite: !photo.is_favorite }
    })
  }

  const deletePhoto = (photoId: string) => {
    dispatch({ type: 'DELETE_CLIENT_GALLERY_PHOTO', payload: photoId })
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0A0A]/90 border-b border-[#262626] px-4 py-4">
        <div className="flex items-center gap-4">
          <Link to="/client/profile" className="p-2 -ml-2 hover:bg-[#111111] rounded-full">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-semibold">Meu Visual</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Add Photo Button */}
        <button
          onClick={() => setShowUpload(true)}
          className="w-full flex items-center justify-center gap-3 bg-[#FF6B00] text-white font-semibold py-4 rounded-xl"
        >
          <Plus size={20} />
          Adicionar Referência
        </button>

        {/* Upload Form */}
        {showUpload && (
          <div className="bg-[#111111] border border-[#262626] rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Nova Referência</h3>
            <input
              type="text"
              placeholder="URL da imagem"
              value={newPhotoUrl}
              onChange={(e) => setNewPhotoUrl(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 focus:outline-none focus:border-[#FF6B00]"
            />
            <input
              type="text"
              placeholder="Legenda"
              value={newPhotoCaption}
              onChange={(e) => setNewPhotoCaption(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 focus:outline-none focus:border-[#FF6B00]"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 py-3 border border-[#262626] rounded-lg text-gray-300"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddPhoto}
                className="flex-1 py-3 bg-[#FF6B00] text-white font-semibold rounded-lg"
              >
                Adicionar
              </button>
            </div>
          </div>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Star className="text-[#FF6B00]" size={20} />
              Favoritos
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {favorites.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deletePhoto}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Photos */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            {favorites.length > 0 ? 'Todas as Referências' : 'Minhas Referências'}
          </h3>
          {photos.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <ImageIcon size={64} className="mx-auto mb-4 opacity-50" />
              <p>Nenhuma referência cadastrada</p>
              <p className="text-sm">Adicione fotos dos cortes que você gosta!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {others.length > 0 ? others.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deletePhoto}
                />
              )) : favorites.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deletePhoto}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function PhotoCard({
  photo,
  onToggleFavorite,
  onDelete
}: {
  photo: ClientGalleryPhoto
  onToggleFavorite: (photo: ClientGalleryPhoto) => void
  onDelete: (photoId: string) => void
}) {
  return (
    <div className="bg-[#111111] border border-[#262626] rounded-xl overflow-hidden group">
      <div className="aspect-square bg-[#262626] relative">
        <img
          src={photo.image_url}
          alt={photo.caption}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-3 left-3 right-3 flex justify-between">
            <button
              onClick={() => onToggleFavorite(photo)}
              className={`p-2 rounded-full ${photo.is_favorite ? 'bg-[#FF6B00] text-white' : 'bg-white/20 text-white'}`}
            >
              <Star size={16} fill={photo.is_favorite ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={() => onDelete(photo.id)}
              className="p-2 rounded-full bg-red-500/80 text-white"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
      {photo.caption && (
        <div className="p-3">
          <p className="text-sm text-gray-300 line-clamp-2">{photo.caption}</p>
        </div>
      )}
    </div>
  )
}
