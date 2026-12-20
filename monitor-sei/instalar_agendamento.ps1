# Cria 2 tarefas diárias (08:00 e 18:00). Rode uma vez, no PowerShell.
# Se perder o horário (PC desligado), roda assim que ligar.
$py = (Get-Command pythonw -ErrorAction SilentlyContinue).Source
if (-not $py) { $py = (Get-Command python).Source }
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$acao = New-ScheduledTaskAction -Execute $py -Argument "`"$dir\monitor_sei.py`"" -WorkingDirectory $dir
$conf = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
$gat  = @((New-ScheduledTaskTrigger -Daily -At 08:00), (New-ScheduledTaskTrigger -Daily -At 18:00))
Register-ScheduledTask -TaskName "MonitorSEI" -Action $acao -Trigger $gat -Settings $conf -Force
Write-Host "Pronto. Teste agora: Start-ScheduledTask -TaskName MonitorSEI"
