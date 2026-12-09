const projectThemes = [
  'project-art--northstar',
  'project-art--goodwell',
  'project-art--fieldnotes',
]

const skillCategoryDetails = {
  frontend: {
    title: 'Frontend',
    note: 'Interfaces that feel as good as they work.',
  },
  backend: {
    title: 'Backend',
    note: 'Reliable foundations for real-world products.',
  },
  database: {
    title: 'Database',
    note: 'Structured data that supports useful products.',
  },
  tools: {
    title: 'Tools & process',
    note: 'From a first sketch to a polished release.',
  },
  other: {
    title: 'Other skills',
    note: 'A few more tools in the toolkit.',
  },
}

export function mapProjectsResponse(projects) {
  return projects.map((project, index) => {
    const year = project.createdAt
      ? new Date(project.createdAt).getFullYear()
      : null

    return {
      id: project._id,
      name: project.title,
      category: `${project.featured ? 'Featured' : 'Project'}${year ? ` · ${year}` : ''}`,
      description: project.description,
      tags: project.techStack || [],
      theme: projectThemes[index % projectThemes.length],
      mark: project.title.slice(0, 1).toUpperCase(),
      imageUrl: project.imageUrl,
      liveUrl: project.liveUrl,
      sourceUrl: project.sourceUrl,
      featured: project.featured,
      published: project.published,
      sortOrder: project.sortOrder,
    }
  })
}

export function mapSkillsResponse(skills) {
  const groups = new Map()

  for (const skill of skills) {
    const category = skill.category || 'other'
    const details = skillCategoryDetails[category] || skillCategoryDetails.other

    if (!groups.has(category)) {
      groups.set(category, {
        title: details.title,
        note: details.note,
        skills: [],
      })
    }

    groups.get(category).skills.push(
      skill.name.charAt(0).toUpperCase() + skill.name.slice(1),
    )
  }

  return Array.from(groups.values())
}

export function mapAdminProject(project, index = 0) {
  const [mappedProject] = mapProjectsResponse([project])

  return {
    ...mappedProject,
    theme: projectThemes[index % projectThemes.length],
  }
}
