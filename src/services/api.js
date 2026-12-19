export const wait = (milliseconds) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })

export const simulateRequest = async (operation, latency = 420) => {
  await wait(latency)
  return operation()
}
