import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'producto',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre del producto',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categoria',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          {title: 'Probiótico', value: 'Probiótico'},
          {title: 'Hidrolizado', value: 'Hidrolizado'},
          {title: 'Desinfectante', value: 'Desinfectante'},
          {title: 'Suplemento', value: 'Suplemento'},
          {title: 'Oxigenante', value: 'Oxigenante'},
          {title: 'Inmunoestimulante', value: 'Inmunoestimulante'},
        ],
      },
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen del producto',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'precio',
      title: 'Precio (USD)',
      type: 'number',
    }),
    defineField({
      name: 'tags',
      title: 'Etiquetas',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'disponible',
      title: 'Disponible',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'nombre',
      subtitle: 'categoria',
      media: 'imagen',
    },
  },
})
