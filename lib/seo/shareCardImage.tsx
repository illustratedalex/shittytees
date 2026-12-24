import { ImageResponse } from 'next/og';
import {
  SHARE_CARD_BACKGROUND,
  SHARE_CARD_HEIGHT,
  SHARE_CARD_WIDTH,
  loadShareImageSrc,
} from '@/lib/seo/shareCard';

function titleSize(title: string): number {
  if (title.length > 52) return 40;
  if (title.length > 36) return 48;
  if (title.length > 24) return 56;
  return 64;
}

export async function renderProductShareCard(name: string, mockupSrc?: string) {
  const imageSrc = mockupSrc ? await loadShareImageSrc(mockupSrc) : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: SHARE_CARD_BACKGROUND,
          color: '#f3efe6',
          padding: '28px 40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 560,
            height: 574,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageSrc} width={560} height={574} style={{ objectFit: 'contain' }} alt="" />
          ) : null}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 560,
            paddingLeft: 28,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: titleSize(name),
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            {name}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontSize: 24,
              color: '#c8bba3',
            }}
          >
            shittytees.com
          </div>
        </div>
      </div>
    ),
    { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT },
  );
}

export async function renderListingShareCard(title: string, mockupSrcs: string[]) {
  const images = (await Promise.all(mockupSrcs.slice(0, 4).map((src) => loadShareImageSrc(src))))
    .filter((src): src is string => Boolean(src));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: SHARE_CARD_BACKGROUND,
          color: '#f3efe6',
          padding: '28px 36px 24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', fontSize: 42, fontWeight: 800, letterSpacing: -1 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 22, color: '#c8bba3' }}>shittytees.com</div>
        </div>
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'space-between' }}>
          {images.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src.slice(0, 48)}
              src={src}
              width={270}
              height={500}
              style={{ objectFit: 'contain' }}
              alt=""
            />
          ))}
        </div>
      </div>
    ),
    { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT },
  );
}
