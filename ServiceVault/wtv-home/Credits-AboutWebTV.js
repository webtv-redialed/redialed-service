var minisrv_service_file = true;

headers = `200 OK
Connection: Keep-Alive
Content-Type: text/html`;

data = engine.renderFileSync('wtv-home/creditsAboutWebTV', { manufacturer: session_data.getManufacturer(), hasSoftmodem: session_data.hasCap("client-has-softmodem"), hasTVExperience: session_data.hasCap("client-has-tv-experience"), isJapaneseClient: session_data.isJapaneseClient() });