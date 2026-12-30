# Reads every phrase NVDA said (screen-reader/out/*.json) aloud with a Windows voice and saves one
# .wav per transcript. This is a re-reading of NVDA's text, NOT NVDA's own audio: the runner has no
# sound card and Guidepup returns text only. It lets a person hear the order and rhythm of the phrases.
Add-Type -AssemblyName System.Speech
$out = Join-Path $PSScriptRoot 'out'
$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice.GetInstalledVoices() | ForEach-Object { "$($_.VoiceInfo.Name) $($_.VoiceInfo.Culture)" } | Set-Content (Join-Path $out 'voices.txt')
foreach ($file in Get-ChildItem $out -Filter *.json) {
  $json = Get-Content $file.FullName -Raw | ConvertFrom-Json
  $phrases = @()
  if ($json.all) { $phrases = $json.all }
  elseif ($json -is [array]) { $phrases = $json | ForEach-Object { $_.spoken } | Where-Object { $_ } }
  if (-not $phrases) { continue }
  $voice.SetOutputToWaveFile((Join-Path $out ($file.BaseName + '.wav')))
  foreach ($p in $phrases) {
    $b = New-Object System.Speech.Synthesis.PromptBuilder
    $b.AppendText([string]$p)
    $b.AppendBreak([TimeSpan]::FromMilliseconds(700))
    $voice.Speak($b)
  }
  $voice.SetOutputToNull()
}
