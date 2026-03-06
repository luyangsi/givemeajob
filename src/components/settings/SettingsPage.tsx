'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import { useTheme } from '@/context/ThemeContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { Input } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Button } from '@/components/ui/Button'
import { Tabs, TabPanel } from '@/components/ui/Tabs'
import { Theme } from '@/types'
import { cn } from '@/lib/utils'
import { User, Palette, Bell, Sun, Moon, Monitor } from 'lucide-react'

const TABS = [
  { value: 'profile', label: 'Profile', icon: <User className="w-3.5 h-3.5" /> },
  { value: 'appearance', label: 'Appearance', icon: <Palette className="w-3.5 h-3.5" /> },
  { value: 'notifications', label: 'Notifications', icon: <Bell className="w-3.5 h-3.5" /> },
]

const THEME_OPTIONS: { value: Theme; label: string; icon: React.ReactNode; description: string }[] = [
  { value: 'light', label: 'Light', icon: <Sun className="w-4 h-4" />, description: 'Always use light mode' },
  { value: 'dark', label: 'Dark', icon: <Moon className="w-4 h-4" />, description: 'Always use dark mode' },
  { value: 'system', label: 'System', icon: <Monitor className="w-4 h-4" />, description: 'Match system preference' },
]

export function SettingsPage() {
  const { settings, updateSettings } = useSettings()
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')

  const [name, setName] = useState(settings.profile.name)
  const [email, setEmail] = useState(settings.profile.email)

  const handleSaveProfile = () => {
    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
    updateSettings({
      profile: { name, email, avatarInitials: initials },
    })
  }

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader title="Settings" description="Manage your account and preferences" />

      <div className="flex-1 px-8 py-6 max-w-2xl">
        <Tabs tabs={TABS} value={activeTab} onValueChange={setActiveTab}>
          {/* Profile */}
          <TabPanel value="profile">
            <div className="space-y-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-brand-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl font-semibold">
                    {settings.profile.avatarInitials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{settings.profile.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">{settings.profile.email}</p>
                </div>
              </div>

              <div className="space-y-4 p-5 bg-gray-50 dark:bg-[#1a1a1f] rounded-xl border border-gray-100 dark:border-[#2e2e36]">
                <Input
                  label="Display name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
                <div className="flex justify-end">
                  <Button onClick={handleSaveProfile} size="sm">Save profile</Button>
                </div>
              </div>
            </div>
          </TabPanel>

          {/* Appearance */}
          <TabPanel value="appearance">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Choose how Flowboard looks.</p>
              <div className="grid grid-cols-3 gap-3">
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTheme(opt.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center',
                      theme === opt.value
                        ? 'border-brand-500 bg-brand-500/5'
                        : 'border-gray-200 dark:border-[#2e2e36] hover:border-gray-300 dark:hover:border-gray-600'
                    )}
                  >
                    <span
                      className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center',
                        theme === opt.value
                          ? 'bg-brand-500 text-white'
                          : 'bg-gray-100 dark:bg-[#222228] text-gray-500 dark:text-gray-400'
                      )}
                    >
                      {opt.icon}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{opt.label}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-600 mt-0.5">{opt.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </TabPanel>

          {/* Notifications */}
          <TabPanel value="notifications">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Configure when you want to be notified.
              </p>
              <div className="space-y-3 p-5 bg-gray-50 dark:bg-[#1a1a1f] rounded-xl border border-gray-100 dark:border-[#2e2e36]">
                <Switch
                  label="Due date reminders"
                  description="Get notified when tasks are due"
                  checked={settings.notifications.dueDateReminders}
                  onCheckedChange={(v) =>
                    updateSettings({
                      notifications: { ...settings.notifications, dueDateReminders: v },
                    })
                  }
                />
                <div className="h-px bg-gray-100 dark:bg-[#2e2e36]" />
                <Switch
                  label="Habit reminders"
                  description="Daily reminder to check in on habits"
                  checked={settings.notifications.habitReminders}
                  onCheckedChange={(v) =>
                    updateSettings({
                      notifications: { ...settings.notifications, habitReminders: v },
                    })
                  }
                />
                <div className="h-px bg-gray-100 dark:bg-[#2e2e36]" />
                <Switch
                  label="Weekly report"
                  description="Receive a weekly productivity summary"
                  checked={settings.notifications.weeklyReport}
                  onCheckedChange={(v) =>
                    updateSettings({
                      notifications: { ...settings.notifications, weeklyReport: v },
                    })
                  }
                />
              </div>
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  )
}
