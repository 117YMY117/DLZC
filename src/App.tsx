import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Particles from 'react-tsparticles'
import { loadFull } from 'tsparticles'
import { Engine } from 'tsparticles-engine'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import { FeatureCard } from './components/FlipCard'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [showDemo, setShowDemo] = useState(false)

  const particlesInit = async (engine: Engine) => {
    await loadFull(engine)
  }

  const particlesLoaded = async () => {
    console.log('Particles loaded')
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 animate-gradient">
      {/* 粒子背景 */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "repulse",
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 4,
              },
              repulse: {
                distance: 200,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: "#ffffff",
            },
            links: {
              color: "#ffffff",
              distance: 150,
              enable: true,
              opacity: 0.5,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 2,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 80,
            },
            opacity: {
              value: 0.5,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 5 },
            },
          },
          detectRetina: true,
        }}
        className="absolute inset-0"
      />

      {/* 主要内容 */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        {showDemo ? (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-4xl"
          >
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">炫酷特效演示</h1>
              <p className="text-white/70 mb-6">体验各种炫酷的前端效果</p>
              <motion.button
                onClick={() => setShowDemo(false)}
                className="neon-button px-6 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                返回登录页面
              </motion.button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard />
              <FeatureCard />
              <FeatureCard />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md"
          >
            {/* 玻璃拟态卡片 */}
            <div className="glass-card p-8 animate-float">
              {/* 标题 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-8"
              >
                <h1 className="text-3xl font-bold text-white mb-2">
                  {isLogin ? '欢迎回来' : '创建账户'}
                </h1>
                <p className="text-white/70">
                  {isLogin ? '登录您的账户' : '开始您的旅程'}
                </p>
              </motion.div>

              {/* 表单容器 */}
              <AnimatePresence mode="wait">
                {isLogin ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.5 }}
                  >
                    <LoginForm />
                  </motion.div>
                ) : (
                  <motion.div
                    key="register"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                  >
                    <RegisterForm />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 切换按钮 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center mt-6 space-y-4"
              >
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-white/70 hover:text-white transition-colors duration-300"
                >
                  {isLogin ? '还没有账户？立即注册' : '已有账户？立即登录'}
                </button>
                
                <div className="border-t border-white/20 pt-4">
                  <motion.button
                    onClick={() => setShowDemo(true)}
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🎨 查看炫酷特效演示
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default App 