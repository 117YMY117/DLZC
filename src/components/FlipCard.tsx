import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Zap, Star } from 'lucide-react'

interface FlipCardProps {
  frontContent: React.ReactNode
  backContent: React.ReactNode
  className?: string
}

const FlipCard = ({ frontContent, backContent, className = '' }: FlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className={`perspective-1000 ${className}`}>
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ cursor: 'pointer' }}
      >
        {/* 正面 */}
        <div className="absolute inset-0 backface-hidden">
          <div className="w-full h-full">
            {frontContent}
          </div>
        </div>

        {/* 背面 */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="w-full h-full">
            {backContent}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// 特色功能展示卡片
export const FeatureCard = () => {
  return (
    <FlipCard
      className="w-64 h-80 mx-auto"
      frontContent={
        <div className="glass-card w-full h-full p-6 flex flex-col items-center justify-center text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <Sparkles className="w-12 h-12 text-cyan-400" />
          </motion.div>
          <h3 className="text-xl font-bold text-white mb-2">炫酷特效</h3>
          <p className="text-white/70 text-sm">
            点击卡片查看更多炫酷效果
          </p>
          <div className="mt-4 flex space-x-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Star className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <Zap className="w-4 h-4 text-blue-400" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
            </motion.div>
          </div>
        </div>
      }
      backContent={
        <div className="glass-card w-full h-full p-6 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4"
          >
            <Zap className="w-12 h-12 text-yellow-400" />
          </motion.div>
          <h3 className="text-xl font-bold text-white mb-2">技术亮点</h3>
          <div className="space-y-2 text-sm text-white/70">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              • 粒子背景系统
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              • 玻璃拟态设计
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              • 微交互动画
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              • 3D 翻转效果
            </motion.p>
          </div>
        </div>
      }
    />
  )
}

export default FlipCard 