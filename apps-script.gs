/**
 * 인커라 커피 쿠폰 응모 접수용 Apps Script 웹 앱.
 * 응모 시트(SHEET_ID)에 기록합니다. 배포된 /exec URL을 index.html의 SHEET_URL에 설정하세요.
 */
const SHEET_ID = '1RnmfwoAlyNkgPuTzst37Z0htvJ2OKikGOW8fXd1K-Fs';
const HEADERS = ['접수 ID', '접수 시각', '이름', '전화번호', '개인정보 동의', '유입 경로', '완주 기록'];
const ROUTES = ['표적 카드', '예고장', '직접 접속'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const requestId = /^[a-f0-9]{32}$/.test(String(p.requestId || '')) ? String(p.requestId) : '';
  if (!requestId) return acknowledge_(requestId, false, 'invalid');

  const name = String(p.name || '').trim();
  const phone = String(p.phone || '').trim();
  const route = String(p.route || '');
  const record = String(p.record || '');
  if (!name || name.length > 20 || !/^(?:010-\d{4}-\d{4}|01[16789]-\d{3,4}-\d{4})$/.test(phone) ||
      !ROUTES.includes(route) || !/^(?:[0-9]:[0-5]\d|10:00)$/.test(record)) {
    return acknowledge_(requestId, false, 'invalid');
  }
  if (p.consent !== 'yes') return acknowledge_(requestId, false, 'consent');

  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    lock.waitLock(10000);
    locked = true;
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    let lastRow = sheet.getLastRow();
    if (lastRow === 0) {
      sheet.appendRow(HEADERS);
      lastRow = 1;
    } else {
      const headers = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
      if (HEADERS.some((header, i) => headers[i] !== header)) {
        return acknowledge_(requestId, false, 'sheet_schema');
      }
    }

    if (lastRow > 1) {
      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues().flat();
      if (ids.includes(requestId)) return acknowledge_(requestId, true, 'duplicate');
    }

    sheet.appendRow([
      requestId,
      new Date(),
      clean_(name),
      clean_(phone),
      '동의',
      clean_(route),
      clean_(record)
    ]);
    return acknowledge_(requestId, true, 'accepted');
  } catch (error) {
    console.error(error);
    return acknowledge_(requestId, false, 'server');
  } finally {
    if (locked) lock.releaseLock();
  }
}

function clean_(value) {
  const text = String(value).trim().slice(0, 40);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function acknowledge_(requestId, ok, code) {
  const message = JSON.stringify({type: 'inkera-raffle', requestId, ok, code});
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head><meta charset="utf-8"></head><body><script>' +
    // 구글이 웹 앱 출력을 iframe으로 한 번 더 감싸므로 parent가 아니라 top(게임 페이지)으로 보냅니다.
    'window.top.postMessage(' + message + ', "*");' +
    '</script></body></html>'
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
