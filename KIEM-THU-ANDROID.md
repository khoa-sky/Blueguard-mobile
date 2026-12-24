# BLUEGUARD • Kiểm thử Android từ máy Windows mới

Dùng Windows 10/11 x64, PowerShell, Internet và máy có ảo hóa Intel VT-x hoặc AMD-V. Chạy lần lượt từ trên xuống. Máy đã cấu hình có thể bắt đầu từ mục 3, bỏ qua các khối cài đặt đã có. Chỉ dùng AVD chuyên kiểm thử vì công cụ sẽ đóng và mở lại Expo Go.

## 1. Cài công cụ còn thiếu

Mở PowerShell. Nếu thiếu winget, cài [App Installer](https://apps.microsoft.com/detail/9nblggh4nns1) rồi mở lại PowerShell. Chạy các dòng tương ứng với phần mềm còn thiếu. Dùng Node 24, Python 3.12 và JDK 21 để gần với môi trường gốc.

~~~powershell
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS.24
winget install -e --id Python.Python.3.12
winget install -e --id EclipseAdoptium.Temurin.21.JDK
~~~

Nếu không có gói Node 24 trên winget, tải bản Windows x64 từ [Node 24](https://nodejs.org/dist/latest-v24.x/). Mở lại PowerShell rồi kiểm tra.

~~~powershell
git --version
node --version
npm.cmd --version
py -3.12 --version
java -version
~~~

Kiểm tra Task Manager → Performance → CPU → Virtualization. Nếu tắt, bật ảo hóa trong BIOS/UEFI. Nếu chưa bật Windows Hypervisor Platform, chạy lệnh sau trong PowerShell quản trị rồi khởi động lại khi Windows yêu cầu.

~~~powershell
Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All
~~~

## 2. Lấy mã và cài thư viện

Dùng tài khoản có quyền đọc repo. Nếu đã clone, vào thư mục dự án rồi chạy git switch main và git pull --ff-only thay cho hai dòng đầu.

~~~powershell
git clone --branch main https://github.com/khoa-sky/Blueguard-mobile.git
Set-Location Blueguard-mobile
git rev-parse HEAD
npm.cmd ci
py -3.12 -m venv .venv-qa
.\.venv-qa\Scripts\python.exe -m pip install Pillow==13.0.0 numpy==2.5.5
npm.cmd run check
~~~

Dừng khi gặp lỗi cài đặt hoặc TypeScript. Kết quả mong đợi của kiểm tra tĩnh gồm 100 màn, 68 ảnh hiện dùng, 5 ảnh lưu trữ, 762 sự kiện và 30 khung phụ.

## 3. Cấu hình SDK và máy ảo

Trong PowerShell tại gốc repo, chạy lại khối này mỗi lần mở terminal kiểm thử. Nếu SDK hoặc JDK đã cài ở nơi khác, thay đường dẫn tương ứng. Giữ ANDROID_AVD_HOME đang dùng nếu máy có sẵn AVD.

~~~powershell
$ErrorActionPreference = 'Stop'
$qaDir = Join-Path $env:LOCALAPPDATA 'BlueguardQA'
New-Item -ItemType Directory -Force -Path $qaDir | Out-Null
if (!$env:ANDROID_HOME) { $env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
if (!$env:JAVA_HOME) {
    $env:JAVA_HOME = Get-ChildItem 'C:\Program Files\Eclipse Adoptium\jdk-21*' -Directory | Select-Object -First 1 -ExpandProperty FullName
}
$sdk = $env:ANDROID_HOME
$env:Path = "$env:JAVA_HOME\bin;$sdk\platform-tools;$sdk\emulator;$sdk\cmdline-tools\latest\bin;$qaDir\maestro\bin;$env:Path"
$qaPython = (Resolve-Path .\.venv-qa\Scripts\python.exe).Path
$serial = 'emulator-5554'
$img = 'system-images;android-35;google_apis;x86_64'
java -version
~~~

Nếu thiếu sdkmanager, tải [Android Command-line Tools cho Windows](https://developer.android.com/studio#command-tools) và chấp nhận điều khoản của Android. Khối dưới dùng bản 12.0. Nếu giải nén thủ công thì cần có file cmdline-tools\latest\bin\sdkmanager.bat trong SDK.

~~~powershell
if (!(Test-Path "$sdk\cmdline-tools\latest\bin\sdkmanager.bat")) {
    if (Test-Path "$sdk\cmdline-tools\latest") { throw 'Kiểm tra lại thư mục latest đang có' }
    curl.exe -fL --retry 3 'https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip' -o "$qaDir\tools.zip"
    if ($LASTEXITCODE) { throw 'Không tải được Android tools' }
    Expand-Archive "$qaDir\tools.zip" "$qaDir\tools" -Force
    New-Item -ItemType Directory -Force -Path "$sdk\cmdline-tools" | Out-Null
    Move-Item -LiteralPath "$qaDir\tools\cmdline-tools" -Destination "$sdk\cmdline-tools\latest"
}
sdkmanager.bat "--sdk_root=$sdk" --licenses
sdkmanager.bat "--sdk_root=$sdk" 'platform-tools' 'emulator' 'platforms;android-35' $img
if ($LASTEXITCODE) { throw 'SDK chưa cài xong' }
emulator.exe -accel-check
if ('BLUEGUARD_API35' -notin @(emulator.exe -list-avds)) {
    'no' | avdmanager.bat create avd -n BLUEGUARD_API35 -k $img -d pixel_6
    if ($LASTEXITCODE) { throw 'Không tạo được AVD' }
}
adb devices -l
~~~

Đọc và trả lời các câu hỏi về giấy phép. Nếu cổng 5554 đang dành cho máy ảo khác, đóng máy đó trước. Chỉ mở một phiên BLUEGUARD_API35. Lệnh dưới mở cửa sổ để theo dõi trực tiếp.

~~~powershell
if (!(adb devices | Select-String '^emulator-5554\s')) {
    Start-Process -FilePath "$sdk\emulator\emulator.exe" -ArgumentList '-avd BLUEGUARD_API35 -port 5554 -memory 3072 -cores 4 -no-audio -no-snapshot -gpu auto'
}
$deadline = (Get-Date).AddMinutes(5)
do {
    if ((Get-Date) -gt $deadline) { throw 'Quá 5 phút. Kiểm tra emulator -accel-check' }
    Start-Sleep -Seconds 2
} until ((adb devices | Select-String '^emulator-5554\s+device') -and (adb -s $serial shell getprop sys.boot_completed) -eq '1')
if (@(adb -s $serial emu avd name)[0] -ne 'BLUEGUARD_API35') { throw 'Sai máy ảo' }
adb -s $serial shell wm size
adb -s $serial shell wm density
adb -s $serial shell settings get system font_scale
~~~

Cần màn dọc 1080 × 2400, 420 dpi, chữ 1.0, điều hướng cử chỉ. Nếu sai, kiểm tra cấu hình Pixel 6 trong Device Manager. Mở khóa máy ảo trước khi chạy.

## 4. Cài Expo Go và Maestro nếu thiếu

Dùng [Expo Go SDK 58](https://expo.dev/go?sdkVersion=58&platform=android&device=true) và [Maestro 2.14.0](https://github.com/mobile-dev-inc/Maestro/releases/tag/cli-2.14.0). Các lệnh sau kiểm tra SHA-256 của đúng bản đã dùng trên máy gốc. Nếu gặp lỗi hạ phiên bản, dùng AVD thử nghiệm sạch để giữ dữ liệu cũ.

~~~powershell
if (!(adb -s $serial shell dumpsys package host.exp.exponent | Select-String 'versionName=58\.0\.7\s*$')) {
    $apk = "$qaDir\expo58.apk"
    curl.exe -fL --retry 3 'https://github.com/expo/expo-go-releases/releases/download/Expo-Go-58.0.7/Expo-Go-58.0.7.apk' -o $apk
    if ($LASTEXITCODE -or (Get-FileHash $apk).Hash -ne '9BC02E54E7A5E55F8B1286DD0EE9DCFE184537343D55F1A290065F6D889B8E56') { throw 'Kiểm tra lại APK' }
    adb -s $serial install -r $apk
    if ($LASTEXITCODE) { throw 'Không cài được Expo Go' }
}
if (!(Get-Command maestro.bat -ErrorAction SilentlyContinue)) {
    $zip = "$qaDir\maestro.zip"
    curl.exe -fL --retry 3 'https://github.com/mobile-dev-inc/Maestro/releases/download/cli-2.14.0/maestro.zip' -o $zip
    if ($LASTEXITCODE -or (Get-FileHash $zip).Hash -ne '8EC4D45B57D8FE1CABAC5063FBA93FE8BADD1B0768A01918BE2C192B28B96500') { throw 'Kiểm tra lại Maestro' }
    Expand-Archive -LiteralPath $zip -DestinationPath $qaDir -Force
}
maestro.bat --version
~~~

## 5. Khởi động ứng dụng

Mở PowerShell thứ hai tại gốc repo và giữ Metro chạy trong cửa sổ này. Nếu cổng 8182 đã bị chiếm, đóng phiên Metro cũ của dự án trước khi chạy lại.

~~~powershell
Remove-Item Env:CI -ErrorAction SilentlyContinue
$env:EXPO_NO_TYPESCRIPT_SETUP = '1'
node node_modules/expo/bin/cli start --go --localhost --port 8182 --clear
~~~

Quay lại PowerShell thứ nhất. Chờ kết quả packager-status:running. Mở S01, chờ biên dịch lần đầu và đóng bảng giới thiệu hoặc Developer Menu của Expo Go nếu thấy.

~~~powershell
curl.exe -fsS http://127.0.0.1:8182/status
adb -s $serial reverse tcp:8182 tcp:8182
adb -s $serial shell am start -a android.intent.action.VIEW -d exp://127.0.0.1:8182/--/s01 host.exp.exponent
maestro.bat --device $serial test scripts/android-qa/ready.yaml
~~~

## 6. Chạy kiểm thử trên máy

Chạy từng dòng riêng, chờ xong trước khi chạy dòng tiếp. Không chạm máy ảo trong khi tự động hóa đang chạy. Mỗi lần chạy tạo thư mục mới trong qa-output, gồm ảnh PNG, results.csv và back.txt khi kiểm tra Back hệ thống.

~~~powershell
& $qaPython scripts/android-qa/run.py smoke
& $qaPython scripts/android-qa/run.py back
& $qaPython scripts/android-qa/run.py screens
& $qaPython scripts/android-qa/run.py flows
~~~

| Lệnh | Kết quả cần kiểm tra |
|---|---|
| smoke | S01 → Bắt đầu → S02. Quay lại rồi chọn Tôi đã có tài khoản → S03. |
| back | S21 → S99 → S100 → Đăng xuất → S03. Mũi tên trong ứng dụng về S01. Back Android về launcher trên máy ảo này. Cả hai đều không được hiện lại tài khoản. |
| screens | 100 dòng S01–S100. Kiểm tra mã màn gần nhất, phần chữ, hình, nút và vùng an toàn. S42 tự chuyển sau khoảng 3 giây. |
| flows | 143 bước tham chiếu trong [steps.json](scripts/android-qa/steps.json). F01–05 tài khoản, F06–11 bản đồ và báo cáo, F12–16 cộng đồng và học tập, F17–18 thống kê và riêng tư. |

Chạy lại một luồng, xem các bước cần duyệt và mở thư mục kết quả mới nhất.

~~~powershell
& $qaPython scripts/android-qa/run.py flows --flow F18
$run = Get-ChildItem .\qa-output -Directory | Sort-Object Name -Descending | Select-Object -First 1
Import-Csv "$($run.FullName)\results.csv" | Where-Object status -eq REVIEW | Format-Table
Invoke-Item $run.FullName
~~~

Mã thoát 0 nghĩa là các phép nhận diện tự động đều khớp, 2 có bước cần duyệt, 1 thường là lỗi thực thi. MATCH chỉ xác nhận ảnh gần nhất ở mức màn. Nếu luồng lệch, xem bước đầu tiên bị lệch trước khi kết luận các bước sau. REVIEW được dùng có chủ đích cho lớp phủ, đổi trạng thái tại chỗ và F01 sau khi chuyển tiếng Anh. Mở ảnh bước trước và sau để kiểm tra. Ghi kết quả thủ công riêng kèm commit, mã bước, kỳ vọng, thực tế và tên ảnh.

- F02 thử đăng ký khi chưa đồng ý, sau đó đồng ý và nhập 2345 trước khi hết hạn. Nếu máy chậm, yêu cầu gửi lại rồi nhập tay.
- F06 và F09 kiểm tra nút lọc, lưu nháp. Di chuyển nút Tools của Expo Go nếu che vùng chạm.
- F11 script kiểm tra điều hướng. Thử thêm bằng tay tại S52, nhập “QA ghi chú hiện trường”, đóng bàn phím, lưu và kiểm tra S41 hiện đúng nội dung.
- F15 kịch bản gốc chọn C cả ba lần. Để kiểm tra điểm tối đa, mở S86 rồi chọn C, B, A lần lượt. Thanh tiến độ phải tăng từ 1/3 lên 2/3 rồi đầy. S87 hiển thị 30/30 điểm.
- F18 so ảnh bước 02 và 03 để xác nhận công tắc đổi trạng thái. Chạy thêm back để thử cả hai cách quay lại.

## 7. Đối chiếu và chẩn đoán

[Thiết kế Figma](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2-2) cần quyền đọc nếu muốn đối chiếu trực tiếp. Script dùng 100 ảnh lưu sẵn tại scripts/android-qa/figma, không cần token Figma. Khi thiết kế thay đổi, so lại ảnh tham chiếu trước khi kết luận.

Ảnh gốc 1080 × 2400 được cắt cao 2337 px từ y = 0 cho S01 và y = 36 cho màn khác, quy về 390 × 844. Bỏ 44 px trên, 24 px dưới và góc Expo Go x ≥ 315, y < 143. match_delta32 là phần trăm pixel chênh tối đa 32 ở mỗi kênh màu. Kết quả cũ khoảng 94,64% trung bình sau chụp lại, S01 97,31%. Đây là số tham khảo, không dùng làm ngưỡng nghiệm thu. Khi ảnh còn mờ, chờ tải xong rồi chụp lại.

Ví dụ mở một màn và lấy cây giao diện bằng UI Automator. Dùng adb pull để tránh lỗi PNG trên Windows PowerShell.

~~~powershell
adb -s $serial shell am start -a android.intent.action.VIEW -d exp://127.0.0.1:8182/--/s86 host.exp.exponent
Start-Sleep -Seconds 3
adb -s $serial shell screencap -p /sdcard/blueguard.png
adb -s $serial pull /sdcard/blueguard.png "$qaDir\blueguard.png"
adb -s $serial shell uiautomator dump /sdcard/blueguard.xml
adb -s $serial pull /sdcard/blueguard.xml "$qaDir\blueguard.xml"
~~~

Nếu thấy màn trắng hoặc ảnh cũ, kiểm tra adb devices, cổng Metro, adb reverse và thử lại sau khi ứng dụng tải xong. Không coi một lần mở trực tiếp là đã kiểm tra đường đi. Camera, GPS, OTP thật, đồng bộ máy chủ, các nhánh điều kiện và 899 tương tác Figma cần kiểm tra bổ sung theo phạm vi phát hành.

Kết thúc bằng Ctrl+C tại cửa sổ Metro. Chỉ đóng máy ảo nếu chính bạn đã mở nó cho phiên này.

~~~powershell
adb -s $serial reverse --remove tcp:8182
adb -s $serial emu kill
~~~
