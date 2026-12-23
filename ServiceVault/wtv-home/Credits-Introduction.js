var minisrv_service_file = true

headers = `200 OK
Connection: Keep-Alive
Content-Type: text/html`;

data = engine.renderFileSync('wtv-home/creditsIntro', { isJapaneseClient: session_data.isJapaneseClient()});