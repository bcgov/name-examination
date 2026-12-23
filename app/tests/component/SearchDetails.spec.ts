import { beforeEach, afterEach, describe, it, expect } from 'vitest'
import { VueWrapper, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import flushPromises from 'flush-promises'
import SearchDetails from '~/components/examine/recipe/conflicts/SearchDetails.vue'
import { useConflicts } from '~/store/examine/conflicts'
/* eslint-disable require-jsdoc */

describe('Search Details', () => {
  let wrapper: VueWrapper<any, any>

  beforeEach(() => {
    setActivePinia(createPinia())
    wrapper = mount(SearchDetails, { attachTo: document.body })
  })

  afterEach(() => {
    wrapper.unmount()
  })

  it('hides the icon when no search has run', () => {
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('shows the search in a dialog when the icon is clicked', async () => {
    useConflicts().search = { type: 'Name', term: 'TEST', distinctive: '', descriptive: '' }
    await flushPromises()
    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(document.body.textContent).toContain('Search term: "TEST"')
  })
})
