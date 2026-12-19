import { useCallback, useEffect, useRef, useState } from 'react'

export function useAsyncData(loader, dependencies = []) {
  const [state, setState] = useState({
    data: null,
    error: null,
    status: 'loading',
  })
  const [reloadToken, setReloadToken] = useState(0)
  const loaderRef = useRef(loader)

  useEffect(() => {
    loaderRef.current = loader
  }, [loader])

  useEffect(() => {
    let isCurrent = true

    setState((previous) => ({
      ...previous,
      status: previous.data == null ? 'loading' : 'refreshing',
      error: null,
    }))

    Promise.resolve()
      .then(() => loaderRef.current())
      .then((data) => {
        if (!isCurrent) return
        setState({ data, error: null, status: 'success' })
      })
      .catch((error) => {
        if (!isCurrent) return
        setState((previous) => ({
          ...previous,
          error,
          status: previous.data == null ? 'error' : 'success',
        }))
      })

    return () => {
      isCurrent = false
    }
    // The caller controls when a reload is required through the dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadToken, ...dependencies])

  const refetch = useCallback(() => {
    setReloadToken((token) => token + 1)
  }, [])

  return {
    data: state.data,
    error: state.error,
    loading: state.status === 'loading',
    refreshing: state.status === 'refreshing',
    refetch,
  }
}
