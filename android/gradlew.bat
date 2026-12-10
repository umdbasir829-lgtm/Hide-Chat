@if "%DEBUG%" == "" @echo off
@rem
@rem Copyright 2015 the original author or authors.
@rem
@rem Licensed under the Apache License, Version 2.0 (the "License");
@rem you may not use this file except in compliance with the License.
@rem You may obtain a copy of the License at
@rem
@rem      https://www.apache.org/licenses/LICENSE-2.0
@rem
@rem Unless required by applicable law or agreed to in writing, software
@rem distributed under the License is distributed on an "AS IS" BASIS,
@rem WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
@rem See the License for the specific language governing permissions and
@rem limitations under the License.
@rem

@rem
@rem Gradle startup script for Windows
@rem

if "%OS%"=="Windows_NT" setlocal

set DIRNAME=%~dp0
if "%DIRNAME%" == "" set DIRNAME=.
set APP_BASE_NAME=%~n0
set APP_HOME=%DIRNAME%

if exist "%JAVA_HOME%\bin\java.exe" set JAVA_EXE="%JAVA_HOME%\bin\java.exe"

if defined JAVA_EXE goto init

:noJava
echo 
echo ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.
echo 
echo Please set the JAVA_HOME variable in your environment to match the
echo location of your Java installation.
echo 
goto fail

:init
set DEFAULT_JVM_OPTS="-Xmx64m" "-Xms64m"

set CLASSPATH=%APP_HOME%\gradle\wrapper\gradle-wrapper.jar

"%JAVA_EXE%" %DEFAULT_JVM_OPTS% -classpath "%CLASSPATH%0" org.gradle.wrapper.GradleWrapperMain %*

:fail
rem Set exit file to exit code
if %OS%=="Windows_NT" endlocal
set EXIT_CODE=%?%
if %EXIT_CODE% equ 0 set EXIT_CODE=1
exit %EXIT_CODE%
