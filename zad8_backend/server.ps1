$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:5000/")
$listener.Start()
Write-Host "Serwer dziala! Nasluchuje na http://localhost:5000/"

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response

    $res.Headers.Add("Access-Control-Allow-Origin", "*")
    $res.Headers.Add("Access-Control-Allow-Headers", "Content-Type")

    if ($req.HttpMethod -eq 'OPTIONS') {
        $res.StatusCode = 200
    } elseif ($req.HttpMethod -eq 'POST') {
        $reader = New-Object System.IO.StreamReader($req.InputStream)
        $body = $reader.ReadToEnd()
        $reader.Close()

        Add-Content -Path "dane.txt" -Value $body
        Write-Host "Zapisano dane!"

        $bytes = [System.Text.Encoding]::UTF8.GetBytes('{"status":"success", "message":"Zapisano przez PowerShell!"}')
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    $res.Close()
}