.class public Lcom/waislamah/app/AdhanService;
.super Landroid/app/Service;
.source "AdhanService.java"


# static fields
.field static final K_POS_AT:Ljava/lang/String; = "adhan_pos_at"

.field static final K_POS_KEY:Ljava/lang/String; = "adhan_pos_key"

.field static final K_POS_MS:Ljava/lang/String; = "adhan_pos_ms"

.field static final NOTIF_ID:I = 0x3e9

.field static final RESUME_WINDOW_MS:J = 0x124f80L

.field static final SAME_ADHAN_WINDOW_MS:J = 0x927c0L

.field private static volatile activeKey:Ljava/lang/String;

.field private static volatile activeSince:J


# instance fields
.field private handler:Landroid/os/Handler;

.field private player:Landroid/media/MediaPlayer;

.field private sessionKey:Ljava/lang/String;

.field private ticker:Ljava/lang/Runnable;


# direct methods
.method static bridge synthetic -$$Nest$fgethandler(Lcom/waislamah/app/AdhanService;)Landroid/os/Handler;
    .locals 0

    iget-object p0, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    return-object p0
.end method

.method static bridge synthetic -$$Nest$mclearPosition(Lcom/waislamah/app/AdhanService;)V
    .locals 0

    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->clearPosition()V

    return-void
.end method

.method static bridge synthetic -$$Nest$msavePosition(Lcom/waislamah/app/AdhanService;)V
    .locals 0

    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->savePosition()V

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 24
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    return-void
.end method

.method private clearPosition()V
    .locals 3

    .line 161
    :try_start_0
    const-string v0, "waislamah"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Lcom/waislamah/app/AdhanService;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "adhan_pos_key"

    .line 162
    invoke-interface {v0, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "adhan_pos_ms"

    .line 163
    invoke-interface {v0, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "adhan_pos_at"

    .line 164
    invoke-interface {v0, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    .line 165
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 168
    goto :goto_0

    .line 166
    :catch_0
    move-exception v0

    .line 167
    const-string v1, "Waislamah"

    const-string v2, "clear position failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 169
    :goto_0
    return-void
.end method

.method private play(ZLjava/lang/String;)V
    .locals 8

    .line 42
    const-string v0, "Waislamah"

    :try_start_0
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->releasePlayer()V

    .line 43
    new-instance v1, Landroid/media/MediaPlayer;

    invoke-direct {v1}, Landroid/media/MediaPlayer;-><init>()V

    iput-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    .line 44
    new-instance v2, Landroid/media/AudioAttributes$Builder;

    invoke-direct {v2}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 45
    const/4 v3, 0x4

    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v2

    .line 46
    const/4 v3, 0x2

    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v2

    .line 47
    invoke-virtual {v2}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    move-result-object v2

    .line 44
    invoke-virtual {v1, v2}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 49
    :try_start_1
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    const/4 v2, 0x1

    invoke-virtual {v1, p0, v2}, Landroid/media/MediaPlayer;->setWakeMode(Landroid/content/Context;I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 52
    goto :goto_0

    .line 50
    :catch_0
    move-exception v1

    .line 51
    :try_start_2
    const-string v2, "wake mode failed"

    invoke-static {v0, v2, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 53
    :goto_0
    invoke-virtual {p0}, Lcom/waislamah/app/AdhanService;->getResources()Landroid/content/res/Resources;

    move-result-object v1

    const/high16 v2, 0x7f040000

    invoke-virtual {v1, v2}, Landroid/content/res/Resources;->openRawResourceFd(I)Landroid/content/res/AssetFileDescriptor;

    move-result-object v1

    .line 54
    iget-object v2, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {v1}, Landroid/content/res/AssetFileDescriptor;->getFileDescriptor()Ljava/io/FileDescriptor;

    move-result-object v3

    invoke-virtual {v1}, Landroid/content/res/AssetFileDescriptor;->getStartOffset()J

    move-result-wide v4

    invoke-virtual {v1}, Landroid/content/res/AssetFileDescriptor;->getLength()J

    move-result-wide v6

    invoke-virtual/range {v2 .. v7}, Landroid/media/MediaPlayer;->setDataSource(Ljava/io/FileDescriptor;JJ)V

    .line 55
    invoke-virtual {v1}, Landroid/content/res/AssetFileDescriptor;->close()V

    .line 56
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    new-instance v2, Lcom/waislamah/app/AdhanService$1;

    invoke-direct {v2, p0}, Lcom/waislamah/app/AdhanService$1;-><init>(Lcom/waislamah/app/AdhanService;)V

    invoke-virtual {v1, v2}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 63
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    new-instance v2, Lcom/waislamah/app/AdhanService$2;

    invoke-direct {v2, p0}, Lcom/waislamah/app/AdhanService$2;-><init>(Lcom/waislamah/app/AdhanService;)V

    invoke-virtual {v1, v2}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V

    .line 72
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {v1}, Landroid/media/MediaPlayer;->prepare()V

    .line 73
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {v1}, Landroid/media/MediaPlayer;->getDuration()I

    move-result v1

    invoke-direct {p0, p2, v1}, Lcom/waislamah/app/AdhanService;->resumePosition(Ljava/lang/String;I)I

    move-result p2

    .line 74
    if-lez p2, :cond_0

    .line 75
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v2, "resuming adhan at "

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {v1, p2}, Landroid/media/MediaPlayer;->seekTo(I)V

    .line 78
    :cond_0
    iget-object p2, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {p2}, Landroid/media/MediaPlayer;->start()V

    .line 79
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->startTicker()V

    .line 80
    if-eqz p1, :cond_1

    .line 81
    iget-object p1, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    new-instance p2, Lcom/waislamah/app/AdhanService$3;

    invoke-direct {p2, p0}, Lcom/waislamah/app/AdhanService$3;-><init>(Lcom/waislamah/app/AdhanService;)V

    const-wide/16 v1, 0x2710

    invoke-virtual {p1, p2, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 93
    :cond_1
    goto :goto_1

    .line 88
    :catch_1
    move-exception p1

    .line 89
    const-string p2, "adhan playback failed"

    invoke-static {v0, p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 90
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->clearPosition()V

    .line 91
    const-string p1, "\u0627\u0644\u0635\u0644\u0627\u0629"

    const/4 p2, 0x0

    invoke-static {p0, p1, p2}, Lcom/waislamah/app/Notifications;->postWithSound(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V

    .line 92
    invoke-virtual {p0}, Lcom/waislamah/app/AdhanService;->stopSelf()V

    .line 94
    :goto_1
    return-void
.end method

.method private releasePlayer()V
    .locals 4

    .line 172
    const-string v0, "Waislamah"

    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    .line 173
    if-nez v1, :cond_0

    .line 174
    return-void

    .line 177
    :cond_0
    :try_start_0
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->isPlaying()Z

    move-result v2

    if-eqz v2, :cond_1

    .line 178
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 182
    :cond_1
    goto :goto_0

    .line 180
    :catch_0
    move-exception v2

    .line 181
    const-string v3, "stop failed"

    invoke-static {v0, v3, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 184
    :goto_0
    :try_start_1
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 187
    goto :goto_1

    .line 185
    :catch_1
    move-exception v1

    .line 186
    const-string v2, "release failed"

    invoke-static {v0, v2, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 188
    :goto_1
    const/4 v0, 0x0

    iput-object v0, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    .line 189
    return-void
.end method

.method private resumePosition(Ljava/lang/String;I)I
    .locals 6

    .line 98
    const/4 v0, 0x0

    :try_start_0
    const-string v1, "waislamah"

    invoke-virtual {p0, v1, v0}, Lcom/waislamah/app/AdhanService;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    .line 99
    const-string v2, "adhan_pos_key"

    const-string v3, ""

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {p1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    if-nez p1, :cond_0

    .line 100
    return v0

    .line 102
    :cond_0
    const-string p1, "adhan_pos_at"

    const-wide/16 v2, 0x0

    invoke-interface {v1, p1, v2, v3}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    move-result-wide v2

    .line 103
    const-string p1, "adhan_pos_ms"

    invoke-interface {v1, p1, v0}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result p1

    .line 104
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v4
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    sub-long/2addr v4, v2

    const-wide/32 v1, 0x124f80

    cmp-long v1, v4, v1

    if-lez v1, :cond_1

    .line 105
    return v0

    .line 107
    :cond_1
    const/16 v1, 0x7d0

    if-lt p1, v1, :cond_3

    if-lez p2, :cond_3

    add-int/lit16 p2, p2, -0xfa0

    if-le p1, p2, :cond_2

    goto :goto_0

    .line 110
    :cond_2
    return p1

    .line 108
    :cond_3
    :goto_0
    return v0

    .line 111
    :catch_0
    move-exception p1

    .line 112
    return v0
.end method

.method private savePosition()V
    .locals 4

    .line 141
    iget-object v0, p0, Lcom/waislamah/app/AdhanService;->player:Landroid/media/MediaPlayer;

    .line 142
    if-eqz v0, :cond_2

    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->sessionKey:Ljava/lang/String;

    if-nez v1, :cond_0

    goto :goto_1

    .line 146
    :cond_0
    :try_start_0
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z

    move-result v1

    if-nez v1, :cond_1

    .line 147
    return-void

    .line 149
    :cond_1
    const-string v1, "waislamah"

    const/4 v2, 0x0

    invoke-virtual {p0, v1, v2}, Lcom/waislamah/app/AdhanService;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v1

    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "adhan_pos_key"

    iget-object v3, p0, Lcom/waislamah/app/AdhanService;->sessionKey:Ljava/lang/String;

    .line 150
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v1

    const-string v2, "adhan_pos_ms"

    .line 151
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    move-result v0

    invoke-interface {v1, v2, v0}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "adhan_pos_at"

    .line 152
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    invoke-interface {v0, v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    .line 153
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 156
    goto :goto_0

    .line 154
    :catch_0
    move-exception v0

    .line 155
    const-string v1, "Waislamah"

    const-string v2, "save position failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 157
    :goto_0
    return-void

    .line 143
    :cond_2
    :goto_1
    return-void
.end method

.method private startTicker()V
    .locals 4

    .line 117
    iget-object v0, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    if-nez v0, :cond_0

    .line 118
    new-instance v0, Landroid/os/Handler;

    invoke-virtual {p0}, Lcom/waislamah/app/AdhanService;->getMainLooper()Landroid/os/Looper;

    move-result-object v1

    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    iput-object v0, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    .line 120
    :cond_0
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->stopTicker()V

    .line 121
    new-instance v0, Lcom/waislamah/app/AdhanService$4;

    invoke-direct {v0, p0}, Lcom/waislamah/app/AdhanService$4;-><init>(Lcom/waislamah/app/AdhanService;)V

    iput-object v0, p0, Lcom/waislamah/app/AdhanService;->ticker:Ljava/lang/Runnable;

    .line 130
    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    const-wide/16 v2, 0x3e8

    invoke-virtual {v1, v0, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 131
    return-void
.end method

.method private stopTicker()V
    .locals 2

    .line 134
    iget-object v0, p0, Lcom/waislamah/app/AdhanService;->handler:Landroid/os/Handler;

    if-eqz v0, :cond_0

    iget-object v1, p0, Lcom/waislamah/app/AdhanService;->ticker:Ljava/lang/Runnable;

    if-eqz v1, :cond_0

    .line 135
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 137
    :cond_0
    const/4 v0, 0x0

    iput-object v0, p0, Lcom/waislamah/app/AdhanService;->ticker:Ljava/lang/Runnable;

    .line 138
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    .line 193
    const/4 p1, 0x0

    return-object p1
.end method

.method public onDestroy()V
    .locals 3

    .line 198
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->savePosition()V

    .line 199
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->stopTicker()V

    .line 200
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->releasePlayer()V

    .line 201
    iget-object v0, p0, Lcom/waislamah/app/AdhanService;->sessionKey:Ljava/lang/String;

    if-eqz v0, :cond_0

    sget-object v1, Lcom/waislamah/app/AdhanService;->activeKey:Ljava/lang/String;

    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 202
    const/4 v0, 0x0

    sput-object v0, Lcom/waislamah/app/AdhanService;->activeKey:Ljava/lang/String;

    .line 205
    :cond_0
    :try_start_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x18

    const/4 v2, 0x1

    if-lt v0, v1, :cond_1

    .line 206
    invoke-virtual {p0, v2}, Lcom/waislamah/app/AdhanService;->stopForeground(I)V

    goto :goto_0

    .line 208
    :cond_1
    invoke-virtual {p0, v2}, Lcom/waislamah/app/AdhanService;->stopForeground(Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 212
    :goto_0
    goto :goto_1

    .line 210
    :catch_0
    move-exception v0

    .line 211
    const-string v1, "Waislamah"

    const-string v2, "stopForeground failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 213
    :goto_1
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    .line 214
    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 10

    .line 218
    const/4 p2, 0x2

    if-eqz p1, :cond_0

    const-string p3, "STOP"

    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {p3, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p3

    if-eqz p3, :cond_0

    .line 219
    invoke-direct {p0}, Lcom/waislamah/app/AdhanService;->clearPosition()V

    .line 220
    invoke-virtual {p0}, Lcom/waislamah/app/AdhanService;->stopSelf()V

    .line 221
    return p2

    .line 223
    :cond_0
    const/4 p3, 0x0

    if-eqz p1, :cond_1

    const-string v0, "label"

    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    goto :goto_0

    :cond_1
    move-object v0, p3

    .line 224
    :goto_0
    if-eqz p1, :cond_2

    const-string v1, "time"

    invoke-virtual {p1, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    goto :goto_1

    :cond_2
    move-object v1, p3

    .line 225
    :goto_1
    if-nez v0, :cond_3

    .line 226
    const-string v0, "\u0627\u0644\u0635\u0644\u0627\u0629"

    .line 228
    :cond_3
    if-eqz p1, :cond_4

    const-string p3, "sound"

    invoke-virtual {p1, p3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p3

    :cond_4
    const-string p1, "short"

    invoke-virtual {p1, p3}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result p1

    .line 229
    if-nez v1, :cond_5

    const-string p3, ""

    goto :goto_2

    :cond_5
    move-object p3, v1

    :goto_2
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v2

    const-string v3, "|"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v2

    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p3

    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p3

    .line 230
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    .line 232
    sget-object v4, Lcom/waislamah/app/AdhanService;->activeKey:Ljava/lang/String;

    invoke-virtual {p3, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v4

    const-string v5, "Waislamah"

    if-eqz v4, :cond_6

    sget-wide v6, Lcom/waislamah/app/AdhanService;->activeSince:J

    sub-long v6, v2, v6

    const-wide/32 v8, 0x927c0

    cmp-long v4, v6, v8

    if-gez v4, :cond_6

    .line 233
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v0, "adhan already playing for "

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    const-string p3, ", ignoring duplicate start"

    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-static {v5, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 234
    return p2

    .line 237
    :cond_6
    sput-object p3, Lcom/waislamah/app/AdhanService;->activeKey:Ljava/lang/String;

    .line 238
    sput-wide v2, Lcom/waislamah/app/AdhanService;->activeSince:J

    .line 239
    iput-object p3, p0, Lcom/waislamah/app/AdhanService;->sessionKey:Ljava/lang/String;

    .line 241
    invoke-static {p0}, Lcom/waislamah/app/Notifications;->ensure(Landroid/content/Context;)V

    .line 242
    const-string v2, "adhan_playback"

    const/4 v3, 0x1

    invoke-static {p0, v2, v0, v1, v3}, Lcom/waislamah/app/Notifications;->build(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Z)Landroid/app/Notification;

    move-result-object v0

    .line 244
    :try_start_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1d

    const/16 v3, 0x3e9

    if-lt v1, v2, :cond_7

    .line 245
    invoke-virtual {p0, v3, v0, p2}, Lcom/waislamah/app/AdhanService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_3

    .line 247
    :cond_7
    invoke-virtual {p0, v3, v0}, Lcom/waislamah/app/AdhanService;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 251
    :goto_3
    goto :goto_4

    .line 249
    :catch_0
    move-exception v0

    .line 250
    const-string v1, "startForeground failed"

    invoke-static {v5, v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 252
    :goto_4
    invoke-direct {p0, p1, p3}, Lcom/waislamah/app/AdhanService;->play(ZLjava/lang/String;)V

    .line 253
    return p2
.end method
