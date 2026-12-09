function ApiFeedback({ error, isLoading, isUsingSampleData, resourceName }) {
  if (isLoading) {
    return (
      <p className="api-feedback" role="status">
        Loading live {resourceName}…
      </p>
    )
  }

  if (!isUsingSampleData) {
    return null
  }

  const message = error
    ? `${error} Showing sample ${resourceName} instead.`
    : `No ${resourceName} are published in the API yet. Showing sample ${resourceName} instead.`

  return (
    <p className="api-feedback" role={error ? 'alert' : 'status'}>
      {message}
    </p>
  )
}

export default ApiFeedback
