import React from 'react'
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  phone?: string
  service?: string
  message?: string
  lang?: string
}

const Email = ({ name, phone, service, message, lang }: Props) => (
  <Html lang="ru" dir="ltr">
    <Head />
    <Preview>Новая заявка на приём — {name ?? 'клиент'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Новая заявка — Баш Дент</Heading>
        <Section style={box}>
          <Text style={row}><b>Имя:</b> {name ?? '—'}</Text>
          <Text style={row}><b>Телефон:</b> {phone ?? '—'}</Text>
          <Text style={row}><b>Услуга:</b> {service || 'не выбрана'}</Text>
          <Text style={row}><b>Комментарий:</b> {message || '—'}</Text>
          <Text style={row}><b>Язык сайта:</b> {(lang ?? 'ru').toUpperCase()}</Text>
        </Section>
        <Text style={note}>Заявка также отправлена в Telegram и сохранена на сайте.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `Новая заявка на приём: ${d['name'] ?? 'клиент'}`,
  displayName: 'Новая заявка на приём',
  to: 'kogarov92@mail.ru',
  previewData: { name: 'Иван Петров', phone: '+7 900 000-00-00', service: 'Лечение кариеса', message: 'Удобно после 17:00', lang: 'ru' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = { fontSize: '22px', color: '#0f3b4c', margin: '0 0 16px' }
const box = { backgroundColor: '#f1f7f9', borderRadius: '12px', padding: '12px 18px' }
const row = { fontSize: '15px', color: '#1f2937', margin: '6px 0' }
const note = { fontSize: '13px', color: '#6b7280', marginTop: '18px' }
