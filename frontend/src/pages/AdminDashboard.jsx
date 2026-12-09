import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  Check,
  Eye,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Pencil,
  Settings2,
  Trash2,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { adminApi, authApi, getApiErrorMessage, profileApi, projectApi, skillApi } from '../services/api.js'
import { mapAdminProject } from '../services/portfolioAdapters.js'

const messageColors = ['avatar--peach', 'avatar--blue', 'avatar--green']

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [authorizationFailure, setAuthorizationFailure] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { refreshUser } = useAuth()
  const date = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  const refreshDashboard = useCallback(async () => {
    setIsLoading(true)
    setError('')
    setAuthorizationFailure(false)

    try {
      const [stats, projects, skills, messageData, profile] = await Promise.all([
        adminApi.getStats(),
        adminApi.listProjects(),
        adminApi.listSkills(),
        adminApi.listMessages({ page: 1, limit: 20 }),
        profileApi.getCurrent(),
      ])

      setDashboard({
        stats,
        projects,
        skills,
        messages: messageData.messages,
        profile,
      })
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        authApi.logout()
      }
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not load the admin dashboard.'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshDashboard()
  }, [refreshDashboard])

  async function addProject() {
    const title = window.prompt('Project title')
    if (!title?.trim()) return

    const description = window.prompt('Project description (at least 10 characters)')
    if (!description?.trim()) return

    const technologies = window.prompt('Technologies, separated by commas', 'React, Node.js')
    const projectTitle = title.trim()
    const projectDescription = description.trim()
    const techStack = technologies
      ? technologies.split(',').map((technology) => technology.trim()).filter(Boolean)
      : []

    if (projectTitle.length < 2 || projectTitle.length > 120) {
      setAuthorizationFailure(false)
      setError('Project title must be between 2 and 120 characters.')
      return
    }

    if (projectDescription.length < 10 || projectDescription.length > 3000) {
      setAuthorizationFailure(false)
      setError('Project description must be between 10 and 3000 characters.')
      return
    }

    if (techStack.length > 20 || techStack.some((technology) => technology.length > 40)) {
      setAuthorizationFailure(false)
      setError('Enter up to 20 technologies, each no longer than 40 characters.')
      return
    }

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await projectApi.create({
        title: projectTitle,
        description: projectDescription,
        techStack,
      })
      setNotice('Project created.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not create the project.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function editProject(project) {
    const title = window.prompt('Project title', project.name)
    if (!title?.trim()) return

    const description = window.prompt('Project description', project.description)
    if (!description?.trim()) return

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await projectApi.update(project.id, { title: title.trim(), description: description.trim() })
      setNotice('Project updated.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not update the project.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function removeProject(project) {
    if (!window.confirm(`Delete "${project.name}"? This cannot be undone.`)) return

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await projectApi.remove(project.id)
      setNotice('Project deleted.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not delete the project.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function addSkill() {
    const name = window.prompt('Skill name')
    if (!name?.trim()) return

    const category = window.prompt(
      'Category: frontend, backend, database, tools, or other',
      'frontend',
    )
    if (!category?.trim()) return

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await skillApi.create({ name: name.trim(), category: category.trim().toLowerCase() })
      setNotice('Skill created.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not create the skill.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function editSkill(skill) {
    const name = window.prompt('Skill name', skill.name)
    if (!name?.trim()) return

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await skillApi.update(skill._id, { name: name.trim() })
      setNotice('Skill updated.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not update the skill.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function removeSkill(skill) {
    if (!window.confirm(`Delete the ${skill.name} skill? This cannot be undone.`)) return

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await skillApi.remove(skill._id)
      setNotice('Skill deleted.')
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not delete the skill.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function toggleMessageStatus(message) {
    const status = message.status === 'new' ? 'read' : 'new'
    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await adminApi.updateMessageStatus(message._id, status)
      setNotice(`Message marked ${status}.`)
      await refreshDashboard()
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not update the message.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function removeMessage(message) {
    if (!window.confirm(`Permanently delete the message from ${message.name}? This cannot be undone.`)) {
      return
    }

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      await adminApi.deleteMessage(message._id)
      setDashboard((currentDashboard) => {
        if (!currentDashboard) return currentDashboard

        return {
          ...currentDashboard,
          messages: currentDashboard.messages.filter((item) => item._id !== message._id),
          stats: {
            ...currentDashboard.stats,
            messages: {
              total: Math.max(0, currentDashboard.stats.messages.total - 1),
              unread: Math.max(
                0,
                currentDashboard.stats.messages.unread - (message.status === 'new' ? 1 : 0),
              ),
            },
          },
        }
      })
      setNotice('Message permanently deleted.')
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not delete the message.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function saveProfile(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const updates = {
      name: formData.get('name').trim(),
      title: formData.get('title').trim(),
      bio: formData.get('bio').trim(),
      location: formData.get('location').trim(),
      avatarUrl: formData.get('avatarUrl').trim(),
      links: {
        website: formData.get('website').trim(),
        github: formData.get('github').trim(),
        linkedin: formData.get('linkedin').trim(),
      },
    }

    setIsSaving(true)
    setError('')
    setAuthorizationFailure(false)
    setNotice('')
    try {
      const updatedProfile = await profileApi.updateCurrent(updates)
      setDashboard((currentDashboard) => currentDashboard
        ? { ...currentDashboard, profile: updatedProfile }
        : currentDashboard)
      await refreshUser(updatedProfile)
      setNotice('Profile updated.')
    } catch (requestError) {
      setAuthorizationFailure([401, 403].includes(requestError.response?.status))
      setError(getApiErrorMessage(requestError, 'Could not update your profile.'))
    } finally {
      setIsSaving(false)
    }
  }

  const projects = dashboard?.projects.map(mapAdminProject) || []
  const skills = dashboard?.skills || []
  const messages = dashboard?.messages || []
  const stats = dashboard?.stats
  const profile = dashboard?.profile

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand"><span className="brand__mark">d.</span><span>devconnect</span></Link>
        <p className="admin-sidebar__label">WORKSPACE</p>
        <nav className="admin-menu" aria-label="Admin navigation">
          <a className="admin-menu__item admin-menu__item--active" href="#overview"><LayoutDashboard size={17} /> Overview</a>
          <a className="admin-menu__item" href="#manage-projects"><FolderKanban size={17} /> Projects <span>{projects.length}</span></a>
          <a className="admin-menu__item" href="#manage-skills"><UsersRound size={17} /> Skills <span>{skills.length}</span></a>
          <a className="admin-menu__item" href="#messages"><Mail size={17} /> Messages <span>{messages.length}</span></a>
          <a className="admin-menu__item" href="#profile"><UsersRound size={17} /> Profile</a>
        </nav>
        <div className="admin-sidebar__bottom">
          <a className="admin-menu__item" href="#overview"><Settings2 size={17} /> Settings</a>
          <div className="admin-user"><span className="admin-avatar">{profile?.name?.slice(0, 2).toUpperCase() || 'AD'}</span><div><strong>{profile?.name || 'Administrator'}</strong><small>{profile?.email || 'Admin account'}</small></div><ArrowUpRight size={15} /></div>
        </div>
      </aside>

      <main className="admin-main" id="overview">
        <header className="admin-topbar">
          <div><p className="eyebrow">{date}</p><h1>Good morning, {profile?.name?.split(' ')[0] || 'there'} <span>✳</span></h1></div>
          <div className="admin-topbar__actions"><button type="button" className="icon-button notification-button" aria-label="Messages"><Bell size={18} /><i /></button><Link to="/" className="admin-view-link"><Eye size={16} /> View portfolio</Link><Link to="/" className="admin-view-link admin-signout-link" onClick={authApi.logout}><LogOut size={16} /> Sign out</Link></div>
        </header>

        {isLoading && !dashboard && <p className="admin-loading" role="status">Loading your admin dashboard…</p>}
        {error && (
          <div className="admin-error" role="alert">
            <p>{error}</p>
            {authorizationFailure && <Link to="/login">Sign in with an admin account</Link>}
            <button type="button" onClick={refreshDashboard}>Try again</button>
          </div>
        )}
        {notice && <p className="admin-notice" role="status">{notice}</p>}

        {dashboard && (
          <>
            <section className="admin-stats" aria-label="Portfolio statistics">
              <article className="admin-stat"><span className="admin-stat__icon"><FolderKanban size={18} /></span><p>Total projects</p><strong>{stats.projects.total}</strong><small>{stats.projects.published} published</small></article>
              <article className="admin-stat"><span className="admin-stat__icon"><Eye size={18} /></span><p>Published projects</p><strong>{stats.projects.published}</strong><small>Visible on your portfolio</small></article>
              <article className="admin-stat"><span className="admin-stat__icon"><UsersRound size={18} /></span><p>Skills</p><strong>{stats.skills.total}</strong><small>Portfolio skills</small></article>
              <article className="admin-stat"><span className="admin-stat__icon"><Mail size={18} /></span><p>New messages</p><strong>{stats.messages.unread}</strong><small>{stats.messages.total} total messages</small></article>
            </section>

            <section className="admin-section" id="manage-projects">
              <div className="admin-section__heading"><div><p className="eyebrow">Your work</p><h2>Projects <span className="count-pill">{projects.length}</span></h2></div><button type="button" className="button admin-add-button" onClick={addProject} disabled={isSaving}><Plus size={16} /> Add project</button></div>
              <div className="admin-project-list">
                {projects.length === 0 && <p className="admin-empty">No projects have been added yet.</p>}
                {projects.map((project) => (
                  <article className="admin-project" key={project.id}>
                    <div className={`admin-project__thumb ${project.theme}`}><span>{project.mark}</span></div>
                    <div className="admin-project__info"><strong>{project.name}</strong><span>{project.category}</span></div>
                    <span className={`published-status ${project.published ? '' : 'published-status--draft'}`}><i />{project.published ? 'Published' : 'Draft'}</span>
                    <button type="button" className="icon-button admin-edit" aria-label={`Edit ${project.name}`} onClick={() => editProject(project)} disabled={isSaving}><Pencil size={15} /></button>
                    <button type="button" className="icon-button admin-delete" aria-label={`Delete ${project.name}`} onClick={() => removeProject(project)} disabled={isSaving}><Trash2 size={16} /></button>
                  </article>
                ))}
              </div>
            </section>

            <section className="admin-section" id="manage-skills">
              <div className="admin-section__heading"><div><p className="eyebrow">Your toolkit</p><h2>Skills <span className="count-pill">{skills.length}</span></h2></div><button type="button" className="button admin-add-button" onClick={addSkill} disabled={isSaving}><Plus size={16} /> Add skill</button></div>
              <div className="admin-project-list">
                {skills.length === 0 && <p className="admin-empty">No skills have been added yet.</p>}
                {skills.map((skill) => (
                  <article className="admin-project" key={skill._id}>
                    <span className="admin-skill-mark">{skill.name.slice(0, 1).toUpperCase()}</span>
                    <div className="admin-project__info"><strong>{skill.name}</strong><span>{skill.category} · {skill.level}%</span></div>
                    <span className={`published-status ${skill.visible ? '' : 'published-status--draft'}`}><i />{skill.visible ? 'Visible' : 'Hidden'}</span>
                    <button type="button" className="icon-button admin-edit" aria-label={`Edit ${skill.name}`} onClick={() => editSkill(skill)} disabled={isSaving}><Pencil size={15} /></button>
                    <button type="button" className="icon-button admin-delete" aria-label={`Delete ${skill.name}`} onClick={() => removeSkill(skill)} disabled={isSaving}><Trash2 size={16} /></button>
                  </article>
                ))}
              </div>
            </section>

            <section className="admin-section admin-messages" id="messages">
              <div className="admin-section__heading"><div><p className="eyebrow">Inbox</p><h2>Recent messages</h2></div><span className="count-pill">{messages.length}</span></div>
              <div className="message-list">
                {messages.length === 0 && <p className="admin-empty">No contact messages yet.</p>}
                {messages.map((message, index) => {
                  const initials = message.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()

                  return (
                    <article className="message-row" key={message._id}>
                      <span className={`message-avatar ${messageColors[index % messageColors.length]}`}>{initials}</span>
                      <div><strong>{message.name}</strong><p>{message.subject || message.message}</p></div>
                      <time>{new Date(message.createdAt).toLocaleDateString()}</time>
                      <button type="button" className="icon-button" aria-label={`Mark message from ${message.name} ${message.status === 'new' ? 'read' : 'new'}`} onClick={() => toggleMessageStatus(message)} disabled={isSaving}>
                        {message.status === 'new' ? <Check size={16} /> : <ArrowUpRight size={16} />}
                      </button>
                      <button type="button" className="icon-button admin-delete" aria-label={`Delete message from ${message.name}`} onClick={() => removeMessage(message)} disabled={isSaving}>
                        <Trash2 size={16} />
                      </button>
                    </article>
                  )
                })}
              </div>
            </section>

            <section className="admin-section" id="profile">
              <div className="admin-section__heading">
                <div><p className="eyebrow">Account details</p><h2>Profile</h2></div>
              </div>
              <form className="admin-profile-form" key={profile.updatedAt} onSubmit={saveProfile}>
                <label>
                  Full name
                  <input name="name" type="text" defaultValue={profile.name} minLength={2} maxLength={80} required />
                </label>
                <label>
                  Professional title
                  <input name="title" type="text" defaultValue={profile.title || ''} maxLength={100} />
                </label>
                <label className="admin-profile-form__wide">
                  Bio
                  <textarea name="bio" defaultValue={profile.bio || ''} maxLength={1000} rows={4} />
                </label>
                <label>
                  Location
                  <input name="location" type="text" defaultValue={profile.location || ''} maxLength={120} />
                </label>
                <label>
                  Avatar URL
                  <input name="avatarUrl" type="url" defaultValue={profile.avatarUrl || ''} maxLength={500} />
                </label>
                <label>
                  Website
                  <input name="website" type="url" defaultValue={profile.links?.website || ''} />
                </label>
                <label>
                  GitHub URL
                  <input name="github" type="url" defaultValue={profile.links?.github || ''} />
                </label>
                <label>
                  LinkedIn URL
                  <input name="linkedin" type="url" defaultValue={profile.links?.linkedin || ''} />
                </label>
                <div className="admin-profile-form__wide">
                  <p className="admin-profile-email">Account email: <strong>{profile.email}</strong></p>
                  <button type="submit" className="button admin-add-button" disabled={isSaving}>
                    {isSaving ? 'Saving…' : 'Save profile'}
                  </button>
                </div>
              </form>
            </section>
          </>
        )}
        <footer className="admin-footer"><span><BriefcaseBusiness size={14} /> Your portfolio, your story.</span><span>DEVCONNECT ADMIN</span></footer>
      </main>
    </div>
  )
}

export default AdminDashboard
