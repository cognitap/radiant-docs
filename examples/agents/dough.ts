import {
  A2UI_PROTOCOL_VERSION,
  RADIANT_A2UI_EXTENSION_CATALOG_ID,
  type A2uiMessage
} from '@cognitap/radiant/a2ui'

/** A recorded agent reply. The agent names a result in `formulas` and uses it in the text. */
export const doughMessages: readonly A2uiMessage[] = [
  {
    version: A2UI_PROTOCOL_VERSION,
    createSurface: {
      surfaceId: 'dough',
      catalogId: RADIANT_A2UI_EXTENSION_CATALOG_ID,
      dataModel: { pizzas: 4, formulas: { flour: 'pizzas * 160' } },
      components: [
        { id: 'root', component: 'Column', children: ['pizzas', 'amounts', 'reset'] },
        {
          id: 'pizzas',
          component: 'Slider',
          label: { '@call': 'calculate', args: { formula: "'Pizzas: ' + pizzas" } },
          min: 1,
          max: 12,
          steps: 11,
          value: { '@path': '/pizzas' }
        },
        {
          id: 'amounts',
          component: 'Text',
          text: {
            '@call': 'calculate',
            args: { formula: "flour + ' g flour, ' + round(flour * 0.65) + ' g water'" }
          }
        },
        {
          id: 'reset',
          component: 'Button',
          child: 'reset_label',
          action: { functionCall: { '@call': 'setValue', args: { path: '/pizzas', value: 4 } } }
        },
        { id: 'reset_label', component: 'Text', text: 'Back to 4' }
      ]
    }
  }
]
