// FROM https://github.com/vuejs/pinia/issues/718
// /* eslint-disable */

/**
@description Creates a useStore function that retrieves the store instance
@param id — id of the store (must be unique)
@param storeSetup — function that defines the store
 */
// export function defineStoreComposable<Id extends string, SS extends () => any>(
//     id: Id,
//     storeSetup: SS,
// ): () => ReturnType<SS> {
//     const piniaStore = defineStore(id, storeSetup)

//     return () => {
//         const store = piniaStore()
//         const storeRefs = storeToRefs(store) as ReturnType<SS>
//         const composable = {} as ReturnType<SS>

//         for (const key in store) {
//             if (key in storeRefs) {
//                 composable[key] = storeRefs[key]
//             } else {
//                 // @ts-expect-error Incorrect store typings
//                 composable[key] = store[key]
//             }
//         }

//         return composable
//     }
// }
