// SDK vendoré (copie du build de ~/Desktop/nomad/packages/sdk/dist) car @nomad/sdk
// n'est pas encore publié sur npm — repasser à `pnpm add @nomad/sdk` quand ce sera le cas.
import { createNomadClient } from "@/vendor/nomad-sdk/index.js"

export const nomad = createNomadClient({
  projectId: "cd2f093f-7189-4947-a286-b248d80ce1ac",
  baseUrl: "https://nomad.red",
})
