import { beforeEach, describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { reactive } from 'vue'
import flushPromises from 'flush-promises'
import Status from '~/components/examine/request_info/Status.vue'
/* eslint-disable require-jsdoc */

const examine = reactive({
  nrNumber: '',
  examiner: '',
  priority: false,
  nameChoices: [] as any[],
  nrStatus: 'DRAFT',
  isApprovedAndExpired: false,
  comments: [] as any[],
})
const transactions = { getLatestIdir: vi.fn() }

vi.mock('~/store/examine', () => ({ useExamination: () => examine }))
vi.mock('~/store/examine/payments', () => ({ usePayments: () => ({}) }))
vi.mock('~/store/transactions', () => ({ useTransactions: () => transactions }))

function mountStatus() {
  return mount(Status, {
    global: {
      stubs: { PriorityLabel: true, ExamineRequestInfoCommentsPopup: true },
    },
  })
}

describe('Request info status', () => {
  beforeEach(() => {
    transactions.getLatestIdir.mockReset().mockResolvedValue('someone@idir')
  })

  it('waits for the NR number before looking up the last idir', async () => {
    examine.nrNumber = ''
    examine.examiner = 'name_request_service_account'
    const wrapper = mountStatus()
    await flushPromises()
    expect(transactions.getLatestIdir).not.toHaveBeenCalled()

    examine.nrNumber = 'NR 1234567'
    await flushPromises()
    expect(transactions.getLatestIdir).toHaveBeenCalledWith('NR 1234567')
    expect(wrapper.find('[data-testid="nrExaminer"]').text()).toBe('someone@idir')
  })

  it('skips the lookup for an idir examiner', async () => {
    examine.nrNumber = 'NR 1234567'
    examine.examiner = 'examiner@idir'
    const wrapper = mountStatus()
    await flushPromises()
    expect(transactions.getLatestIdir).not.toHaveBeenCalled()
    expect(wrapper.find('[data-testid="nrExaminer"]').text()).toBe('examiner@idir')
  })
})
