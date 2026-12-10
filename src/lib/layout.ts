/**
 * 1200px 이상(desk)에서 본문 블록을 옆 메뉴(200px + 간격 48px) 아래 빈자리까지 왼쪽으로 넓힌다.
 * 주보 PDF 창(BulletinView)과 같은 방식. 블록의 위쪽이 옆 메뉴 끝보다 아래에 있어야 겹치지 않으니,
 * 쓰는 곳에서 위 간격을 맞추고 교회앨범 하위 메뉴가 늘면 다시 확인한다.
 */
export const UNDER_SIDE_NAV = "desk:-ml-[248px] desk:w-[calc(100%+248px)]";
