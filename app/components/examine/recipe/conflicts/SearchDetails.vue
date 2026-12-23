<template>
  <div class="flex flex-1 items-center justify-end">
    <button
      v-if="conflicts.search.type"
      type="button"
      class="text-bcgov-blue5"
      title="Search details"
      @click="show = true"
    >
      <QuestionMarkCircleIcon class="h-6 w-6 stroke-2" />
    </button>
    <PopupDialog :show="show" @cancel="show = false">
      <template #title>Search details</template>
      <div class="mt-2 flex flex-col space-y-4">
        <div data-testid="search-summary">
          <p>Search type: <span class="font-bold">{{ conflicts.search.type }}</span></p>
          <p>Search term: <span class="font-bold">"{{ conflicts.search.term }}"</span></p>
          <template v-if="conflicts.search.distinctive">
            <p>Distinctive: <span class="font-bold">"{{ conflicts.search.distinctive }}"</span></p>
            <p>Descriptive: <span class="font-bold">"{{ conflicts.search.descriptive }}"</span></p>
          </template>
        </div>
        <IconButton light @click="show = false">Close</IconButton>
      </div>
    </PopupDialog>
  </div>
</template>

<script setup lang="ts">
/** Question-mark button that shows the last conflict search in a dialog */
import { QuestionMarkCircleIcon } from '@heroicons/vue/24/outline'
import { useConflicts } from '~/store/examine/conflicts'

const conflicts = useConflicts()
const show = ref(false)
</script>
