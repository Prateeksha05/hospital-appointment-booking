@ECHO OFF
SETLOCAL

SET MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin\apache-maven-3.9.6-bin
SET JAVA_EXE=java
IF NOT "%JAVA_HOME%"=="" SET JAVA_EXE=%JAVA_HOME%\bin\java

REM Find the actual classworlds jar (no wildcard)
FOR %%f IN ("%MAVEN_HOME%\boot\plexus-classworlds-*.jar") DO SET CLASSWORLDS_JAR=%%f

IF NOT EXIST "%CLASSWORLDS_JAR%" (
    ECHO Maven not found at %MAVEN_HOME%
    ECHO Downloading Maven 3.9.6...
    powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip' -OutFile '%TEMP%\maven.zip'}"
    IF NOT EXIST "%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin" MKDIR "%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin"
    powershell -Command "& {Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::ExtractToDirectory('%TEMP%\maven.zip', '%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin')}"
    DEL "%TEMP%\maven.zip"
    FOR %%f IN ("%MAVEN_HOME%\boot\plexus-classworlds-*.jar") DO SET CLASSWORLDS_JAR=%%f
)

"%JAVA_EXE%" -classpath "%CLASSWORLDS_JAR%" "-Dclassworlds.conf=%MAVEN_HOME%\bin\m2.conf" "-Dmaven.home=%MAVEN_HOME%" "-Dmaven.multiModuleProjectDirectory=%CD%" org.codehaus.plexus.classworlds.launcher.Launcher %*

ENDLOCAL
