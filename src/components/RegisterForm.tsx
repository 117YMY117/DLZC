import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, User, UserPlus, Check, X } from 'lucide-react'

interface PasswordStrength {
  score: number
  feedback: string[]
}

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: []
  })

  // 密码强度检测
  const checkPasswordStrength = (password: string): PasswordStrength => {
    const feedback: string[] = []
    let score = 0

    if (password.length >= 8) {
      score += 1
    } else {
      feedback.push('密码至少需要8个字符')
    }

    if (/[a-z]/.test(password)) {
      score += 1
    } else {
      feedback.push('需要包含小写字母')
    }

    if (/[A-Z]/.test(password)) {
      score += 1
    } else {
      feedback.push('需要包含大写字母')
    }

    if (/[0-9]/.test(password)) {
      score += 1
    } else {
      feedback.push('需要包含数字')
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      score += 1
    } else {
      feedback.push('需要包含特殊字符')
    }

    return { score, feedback }
  }

  useEffect(() => {
    if (formData.password) {
      setPasswordStrength(checkPasswordStrength(formData.password))
    } else {
      setPasswordStrength({ score: 0, feedback: [] })
    }
  }, [formData.password])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('密码不匹配！')
      return
    }
    if (passwordStrength.score < 3) {
      alert('密码强度不够！')
      return
    }
    
    setIsLoading(true)
    
    // 模拟注册请求
    setTimeout(() => {
      setIsLoading(false)
      console.log('注册数据:', formData)
    }, 2000)
  }

  const getStrengthColor = (score: number) => {
    if (score <= 2) return 'strength-weak'
    if (score <= 3) return 'strength-medium'
    return 'strength-strong'
  }

  const getStrengthText = (score: number) => {
    if (score <= 2) return '弱'
    if (score <= 3) return '中等'
    return '强'
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 用户名输入框 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('username')}
            onBlur={() => setFocusedField(null)}
            className="input-field pl-12"
            placeholder=" "
            required
          />
          <label
            className={`floating-label ${focusedField === 'username' || formData.username ? 'focused' : ''}`}
          >
            用户名
          </label>
        </div>
      </motion.div>

      {/* 邮箱输入框 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative"
      >
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className="input-field pl-12"
            placeholder=" "
            required
          />
          <label
            className={`floating-label ${focusedField === 'email' || formData.email ? 'focused' : ''}`}
          >
            邮箱地址
          </label>
        </div>
      </motion.div>

      {/* 密码输入框 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      >
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            className="input-field pl-12 pr-12"
            placeholder=" "
            required
          />
          <label
            className={`floating-label ${focusedField === 'password' || formData.password ? 'focused' : ''}`}
          >
            密码
          </label>
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        
        {/* 密码强度指示器 */}
        {formData.password && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2 space-y-2"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">密码强度:</span>
              <span className={`font-medium ${
                passwordStrength.score <= 2 ? 'text-red-400' :
                passwordStrength.score <= 3 ? 'text-yellow-400' : 'text-green-400'
              }`}>
                {getStrengthText(passwordStrength.score)}
              </span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-2">
              <div
                className={`password-strength ${getStrengthColor(passwordStrength.score)}`}
                style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
              />
            </div>
            
            {/* 密码要求列表 */}
            <div className="space-y-1">
              {[
                { check: formData.password.length >= 8, text: '至少8个字符' },
                { check: /[a-z]/.test(formData.password), text: '包含小写字母' },
                { check: /[A-Z]/.test(formData.password), text: '包含大写字母' },
                { check: /[0-9]/.test(formData.password), text: '包含数字' },
                { check: /[^A-Za-z0-9]/.test(formData.password), text: '包含特殊字符' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-2 text-xs"
                >
                  {item.check ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <X className="w-3 h-3 text-red-400" />
                  )}
                  <span className={item.check ? 'text-green-400' : 'text-red-400'}>
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* 确认密码输入框 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative"
      >
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('confirmPassword')}
            onBlur={() => setFocusedField(null)}
            className={`input-field pl-12 pr-12 ${
              formData.confirmPassword && formData.password !== formData.confirmPassword
                ? 'border-red-400 focus:ring-red-400'
                : formData.confirmPassword && formData.password === formData.confirmPassword
                ? 'border-green-400 focus:ring-green-400'
                : ''
            }`}
            placeholder=" "
            required
          />
          <label
            className={`floating-label ${focusedField === 'confirmPassword' || formData.confirmPassword ? 'focused' : ''}`}
          >
            确认密码
          </label>
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        
        {/* 密码匹配指示器 */}
        {formData.confirmPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 flex items-center space-x-2 text-sm"
          >
            {formData.password === formData.confirmPassword ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-green-400">密码匹配</span>
              </>
            ) : (
              <>
                <X className="w-4 h-4 text-red-400" />
                <span className="text-red-400">密码不匹配</span>
              </>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* 同意条款 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-start space-x-2 text-sm"
      >
        <input
          type="checkbox"
          className="mt-1 rounded"
          required
        />
        <label className="text-white/70">
          我同意{' '}
          <button type="button" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            服务条款
          </button>
          {' '}和{' '}
          <button type="button" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            隐私政策
          </button>
        </label>
      </motion.div>

      {/* 注册按钮 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.button
          type="submit"
          disabled={isLoading || passwordStrength.score < 3 || formData.password !== formData.confirmPassword}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="neon-button w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
          ) : (
            <UserPlus className="w-5 h-5" />
          )}
          <span>{isLoading ? '注册中...' : '注册'}</span>
        </motion.button>
      </motion.div>
    </form>
  )
}

export default RegisterForm 