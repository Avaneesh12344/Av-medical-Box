import { componentRegistry } from "./quartz/components/registry"
import { getDate } from "./quartz/components/Date"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import type { QuartzPluginData } from "./quartz/plugins/vfile"
import { isFolderPath } from "./quartz/util/path"

type ExplorerNode = {
  slugSegment?: string
  displayName?: string
  isFolder: boolean
}

// Keep the Library shortcut above the vault folders without changing its visible title.
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  sortFn: (a: ExplorerNode, b: ExplorerNode) => {
    const aIsLibrary = a.slugSegment?.toLowerCase() === "library"
    const bIsLibrary = b.slugSegment?.toLowerCase() === "library"
    if (aIsLibrary !== bIsLibrary) return aIsLibrary ? -1 : 1
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    return (a.displayName ?? "").localeCompare(b.displayName ?? "", undefined, {
      numeric: true,
      sensitivity: "base",
    })
  },
})

// Keep numbered folder cards in their intended sequence; retain date ordering for notes.
componentRegistry.setOptionOverrides("@quartz-community/folder-page", {
  sort: (a: QuartzPluginData, b: QuartzPluginData) => {
    const aIsFolder = isFolderPath(a.slug ?? "")
    const bIsFolder = isFolderPath(b.slug ?? "")
    if (aIsFolder !== bIsFolder) return aIsFolder ? -1 : 1

    const aTitle = a.frontmatter?.title ?? ""
    const bTitle = b.frontmatter?.title ?? ""
    if (aIsFolder) {
      return aTitle.localeCompare(bTitle, undefined, { numeric: true, sensitivity: "base" })
    }

    const aDate = a.defaultDateType ? getDate(a) : undefined
    const bDate = b.defaultDateType ? getDate(b) : undefined
    if (aDate && bDate) return bDate.getTime() - aDate.getTime()
    if (aDate) return -1
    if (bDate) return 1
    return aTitle.localeCompare(bTitle, undefined, { numeric: true, sensitivity: "base" })
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
