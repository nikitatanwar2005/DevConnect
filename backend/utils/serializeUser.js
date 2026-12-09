export function serializeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    title: user.title,
    bio: user.bio,
    location: user.location,
    avatarUrl: user.avatarUrl,
    links: user.links,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}
