import { useState, useEffect } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import { Heart, Download, Trash2, RotateCcw, Check, X, Star } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import './App.css'

// 示例图片数据
const sampleImages = [
  {
    id: 1,
    src: '/images/i0wAcevd2Wiu.jpg',
    title: '美丽山景',
    description: '紫色花海与山峦日出'
  },
  {
    id: 2,
    src: '/images/7VeYL0uWh3to.jpg',
    title: '湖光山色',
    description: '宁静的湖泊倒影'
  },
  {
    id: 3,
    src: '/images/ZDh4fDbytPmJ.jpeg',
    title: '雪山湖泊',
    description: '清澈的高山湖泊'
  },
  {
    id: 4,
    src: '/images/SBv0IE0akcoZ.jpg',
    title: '樱花湖景',
    description: '春日樱花与湖水'
  },
  {
    id: 5,
    src: '/images/TD8MOEZAc4ig.jpg',
    title: '瀑布秋景',
    description: '秋日瀑布美景'
  },
  {
    id: 6,
    src: '/images/qx7hZ2IYrMdC.jpg',
    title: '自然风光',
    description: '多样的自然景观'
  },
  {
    id: 7,
    src: '/images/1SIzuJB2Esux.jpeg',
    title: '人像摄影',
    description: '儿童肖像作品'
  },
  {
    id: 8,
    src: '/images/M3QQKCxaiF20.jpg',
    title: '艺术肖像',
    description: '创意人像摄影'
  }
]

// 通知组件
function Notification({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000)
    return () => clearTimeout(timer)
  }, [onClose])

  const icons = {
    save: <Download size={20} className="text-green-600" />,
    delete: <Trash2 size={20} className="text-red-600" />,
    favorite: <Star size={20} className="text-pink-600" />
  }

  const colors = {
    save: 'bg-green-50 border-green-200 text-green-800',
    delete: 'bg-red-50 border-red-200 text-red-800',
    favorite: 'bg-pink-50 border-pink-200 text-pink-800'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, scale: 0.9 }}
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-4 py-3 rounded-lg border shadow-lg flex items-center space-x-2 ${colors[type]}`}
    >
      {icons[type]}
      <span className="font-medium">{message}</span>
    </motion.div>
  )
}

function PhotoCard({ photo, onSwipe, isTop }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-300, 300], [-30, 30])
  const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0])

  // 添加颜色变化效果
  const backgroundColor = useTransform(
    x,
    [-200, -100, 0, 100, 200],
    ['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)', 'rgba(255, 255, 255, 1)', 'rgba(34, 197, 94, 0.05)', 'rgba(34, 197, 94, 0.1)']
  )

  const handleDragEnd = (event, info) => {
    const threshold = 100
    const upThreshold = -80
    
    if (info.offset.x > threshold) {
      onSwipe(photo.id, 'right')
    } else if (info.offset.x < -threshold) {
      onSwipe(photo.id, 'left')
    } else if (info.offset.y < upThreshold) {
      onSwipe(photo.id, 'up')
    } else {
      x.set(0)
      y.set(0)
    }
  }

  return (
    <motion.div
      className={`absolute w-80 h-96 ${isTop ? 'z-20' : 'z-10'}`}
      style={{ x, y, rotate, opacity }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.05 }}
    >
      <motion.div 
        className="w-full h-full rounded-2xl shadow-2xl overflow-hidden"
        style={{ backgroundColor }}
      >
        <div className="relative h-3/4">
          <img
            src={photo.src}
            alt={photo.title}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-lg font-bold">{photo.title}</h3>
            <p className="text-sm opacity-90">{photo.description}</p>
          </div>
          
          {/* 拖拽提示 */}
          <motion.div
            className="absolute top-4 left-4 bg-black/20 rounded-full p-2"
            style={{ opacity: useTransform(x, [-200, -100, 0], [1, 0.5, 0]) }}
          >
            <Trash2 size={20} className="text-red-400" />
          </motion.div>
          
          <motion.div
            className="absolute top-4 right-4 bg-black/20 rounded-full p-2"
            style={{ opacity: useTransform(x, [100, 200, 300], [0, 0.5, 1]) }}
          >
            <Download size={20} className="text-green-400" />
          </motion.div>
          
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/20 rounded-full p-2"
            style={{ opacity: useTransform(y, [-100, -50, 0], [1, 0.5, 0]) }}
          >
            <Star size={20} className="text-pink-400" />
          </motion.div>
        </div>
        <div className="h-1/4 p-3 flex items-center justify-center bg-white">
          <div className="flex space-x-6 text-gray-400 text-xs">
            <div className="flex flex-col items-center">
              <Trash2 size={20} />
              <span className="mt-1">左滑删除</span>
            </div>
            <div className="flex flex-col items-center">
              <Star size={20} />
              <span className="mt-1">上滑收藏</span>
            </div>
            <div className="flex flex-col items-center">
              <Download size={20} />
              <span className="mt-1">右滑保存</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [savedPhotos, setSavedPhotos] = useState([])
  const [favoritePhotos, setFavoritePhotos] = useState([])
  const [deletedPhotos, setDeletedPhotos] = useState([])
  const [notification, setNotification] = useState(null)

  const handleSwipe = (photoId, direction) => {
    const photo = sampleImages.find(p => p.id === photoId)
    
    switch (direction) {
      case 'right':
        setSavedPhotos(prev => [...prev, photo])
        setNotification({ message: '照片已保存', type: 'save' })
        break
      case 'left':
        setDeletedPhotos(prev => [...prev, photo])
        setNotification({ message: '照片已删除', type: 'delete' })
        break
      case 'up':
        setFavoritePhotos(prev => [...prev, photo])
        setNotification({ message: '照片已收藏', type: 'favorite' })
        break
    }
    
    setCurrentIndex(prev => prev + 1)
  }

  const resetPhotos = () => {
    setCurrentIndex(0)
    setSavedPhotos([])
    setFavoritePhotos([])
    setDeletedPhotos([])
    setNotification(null)
  }

  const currentPhoto = sampleImages[currentIndex]
  const nextPhoto = sampleImages[currentIndex + 1]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex flex-col items-center">
      {/* 通知 */}
      <AnimatePresence>
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>

      {/* 头部 */}
      <header className="p-4 text-center">
        <h1 className="text-2xl font-bold text-gray-800">相册滑动管理器</h1>
        <p className="text-sm text-gray-600 mt-1">
          左滑删除 · 右滑保存 · 上滑收藏
        </p>
      </header>

      {/* 主要内容区域 */}
      <div className="flex-1 relative flex items-center justify-center">
        {currentIndex >= sampleImages.length ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white rounded-2xl shadow-2xl p-8 w-80"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">全部完成！</h2>
            <div className="space-y-2 text-sm text-gray-600 mb-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <Download size={16} className="mr-2 text-green-600" />
                  已保存
                </span>
                <span className="font-bold">{savedPhotos.length} 张</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <Star size={16} className="mr-2 text-pink-600" />
                  已收藏
                </span>
                <span className="font-bold">{favoritePhotos.length} 张</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <Trash2 size={16} className="mr-2 text-red-600" />
                  已删除
                </span>
                <span className="font-bold">{deletedPhotos.length} 张</span>
              </div>
            </div>
            <Button onClick={resetPhotos} className="w-full">
              <RotateCcw className="mr-2" size={16} />
              重新开始
            </Button>
          </motion.div>
        ) : (
          <>
            {/* 下一张照片（背景） */}
            {nextPhoto && (
              <PhotoCard
                key={`next-${nextPhoto.id}`}
                photo={nextPhoto}
                onSwipe={handleSwipe}
                isTop={false}
              />
            )}
            
            {/* 当前照片（前景） */}
            {currentPhoto && (
              <PhotoCard
                key={`current-${currentPhoto.id}`}
                photo={currentPhoto}
                onSwipe={handleSwipe}
                isTop={true}
              />
            )}
          </>
        )}
      </div>

      {/* 底部状态栏 */}
      <footer className="p-4 text-center text-sm text-gray-600">
        <div className="flex justify-center space-x-6 mb-2">
          <span className="flex items-center">
            <Download size={14} className="mr-1 text-green-600" />
            {savedPhotos.length}
          </span>
          <span className="flex items-center">
            <Star size={14} className="mr-1 text-pink-600" />
            {favoritePhotos.length}
          </span>
          <span className="flex items-center">
            <Trash2 size={14} className="mr-1 text-red-600" />
            {deletedPhotos.length}
          </span>
        </div>
        <p>
          {currentIndex < sampleImages.length ? 
            `${currentIndex + 1} / ${sampleImages.length}` : 
            '已完成'
          }
        </p>
      </footer>
    </div>
  )
}

export default App

