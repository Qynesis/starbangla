/** Resolves true when an animation ends and false when it is cancelled, so callers never see a rejection. */
export const whenFinished = async (animation: Animation): Promise<boolean> => {
  try {
    await animation.finished
    return true
  } catch {
    return false
  }
}
