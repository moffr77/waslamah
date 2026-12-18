.class public Lcom/waislamah/app/AssetServer;
.super Ljava/lang/Object;
.source "AssetServer.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/waislamah/app/AssetServer$Bounded;
    }
.end annotation


# static fields
.field public static final FALLBACK_URL:Ljava/lang/String; = "file:///android_asset/www/index.html"

.field public static final HOST:Ljava/lang/String; = "waslamah.local"

.field public static final ORIGIN:Ljava/lang/String; = "https://waslamah.local"

.field public static final START_URL:Ljava/lang/String; = "https://waslamah.local/www/index.html"


# instance fields
.field private final assets:Landroid/content/res/AssetManager;


# direct methods
.method public constructor <init>(Landroid/content/res/AssetManager;)V
    .locals 0

    .line 34
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 35
    iput-object p1, p0, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    .line 36
    return-void
.end method

.method static assetPathFor(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 66
    const/4 v0, 0x0

    :try_start_0
    invoke-static {p0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object p0

    invoke-virtual {p0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 69
    nop

    .line 70
    const-string v1, "www/index.html"

    if-eqz p0, :cond_6

    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v2

    if-eqz v2, :cond_0

    goto :goto_2

    .line 71
    :cond_0
    :goto_0
    const-string v2, "/"

    invoke-virtual {p0, v2}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_1

    const/4 v2, 0x1

    invoke-virtual {p0, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p0

    goto :goto_0

    .line 72
    :cond_1
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v3

    if-eqz v3, :cond_2

    return-object v1

    .line 73
    :cond_2
    invoke-virtual {p0, v2}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_3

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p0

    const-string v1, "index.html"

    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    .line 74
    :cond_3
    const-string v1, ".."

    invoke-virtual {p0, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_5

    const-string v1, "//"

    invoke-virtual {p0, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-eqz v1, :cond_4

    goto :goto_1

    .line 75
    :cond_4
    return-object p0

    .line 74
    :cond_5
    :goto_1
    return-object v0

    .line 70
    :cond_6
    :goto_2
    return-object v1

    .line 67
    :catch_0
    move-exception p0

    .line 68
    return-object v0
.end method

.method private static headers(Ljava/lang/String;JLjava/lang/String;J)Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "J",
            "Ljava/lang/String;",
            "J)",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 153
    new-instance p0, Ljava/util/HashMap;

    invoke-direct {p0}, Ljava/util/HashMap;-><init>()V

    .line 154
    const-string p4, "Access-Control-Allow-Origin"

    const-string p5, "*"

    invoke-interface {p0, p4, p5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 155
    const-string p4, "Accept-Ranges"

    const-string p5, "bytes"

    invoke-interface {p0, p4, p5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    const-string p4, "Cache-Control"

    const-string p5, "no-cache"

    invoke-interface {p0, p4, p5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 157
    const-wide/16 p4, 0x0

    cmp-long p4, p1, p4

    if-ltz p4, :cond_0

    const-string p4, "Content-Length"

    invoke-static {p1, p2}, Ljava/lang/Long;->toString(J)Ljava/lang/String;

    move-result-object p1

    invoke-interface {p0, p4, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 158
    :cond_0
    if-eqz p3, :cond_1

    const-string p1, "Content-Range"

    invoke-interface {p0, p1, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 159
    :cond_1
    return-object p0
.end method

.method private lengthOf(Ljava/lang/String;)J
    .locals 5

    .line 109
    const-wide/16 v0, 0x0

    :try_start_0
    iget-object v2, p0, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v2, p1}, Landroid/content/res/AssetManager;->openFd(Ljava/lang/String;)Landroid/content/res/AssetFileDescriptor;

    move-result-object v2

    .line 110
    invoke-virtual {v2}, Landroid/content/res/AssetFileDescriptor;->getLength()J

    move-result-wide v3

    .line 111
    invoke-virtual {v2}, Landroid/content/res/AssetFileDescriptor;->close()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 112
    cmp-long v2, v3, v0

    if-ltz v2, :cond_0

    return-wide v3

    .line 114
    :cond_0
    goto :goto_0

    .line 113
    :catch_0
    move-exception v2

    .line 116
    :goto_0
    nop

    .line 118
    const/4 v2, 0x0

    :try_start_1
    iget-object v3, p0, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v3, p1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object v2

    .line 119
    nop

    .line 120
    const/high16 p1, 0x10000

    new-array p1, p1, [B

    .line 122
    :goto_1
    invoke-virtual {v2, p1}, Ljava/io/InputStream;->read([B)I

    move-result v3
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    if-lez v3, :cond_1

    int-to-long v3, v3

    add-long/2addr v0, v3

    goto :goto_1

    .line 123
    :cond_1
    nop

    .line 127
    if-eqz v2, :cond_2

    :try_start_2
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1

    goto :goto_2

    :catch_1
    move-exception p1

    .line 123
    :cond_2
    :goto_2
    return-wide v0

    .line 127
    :catchall_0
    move-exception p1

    if-eqz v2, :cond_3

    :try_start_3
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_2

    goto :goto_3

    :catch_2
    move-exception v0

    .line 128
    :cond_3
    :goto_3
    throw p1

    .line 124
    :catch_3
    move-exception p1

    .line 125
    nop

    .line 127
    if-eqz v2, :cond_4

    :try_start_4
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_4

    goto :goto_4

    :catch_4
    move-exception p1

    .line 125
    :cond_4
    :goto_4
    const-wide/16 v0, -0x1

    return-wide v0
.end method

.method static mimeOf(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 39
    sget-object v0, Ljava/util/Locale;->US:Ljava/util/Locale;

    invoke-virtual {p0, v0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object p0

    .line 40
    const-string v0, ".html"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_17

    const-string v0, ".htm"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    goto/16 :goto_4

    .line 41
    :cond_0
    const-string v0, ".js"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_16

    const-string v0, ".mjs"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    goto/16 :goto_3

    .line 42
    :cond_1
    const-string v0, ".css"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    const-string p0, "text/css"

    return-object p0

    .line 43
    :cond_2
    const-string v0, ".json"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_15

    const-string v0, ".map"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    goto/16 :goto_2

    .line 44
    :cond_3
    const-string v0, ".woff2"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    const-string p0, "font/woff2"

    return-object p0

    .line 45
    :cond_4
    const-string v0, ".woff"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    const-string p0, "font/woff"

    return-object p0

    .line 46
    :cond_5
    const-string v0, ".ttf"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_6

    const-string p0, "font/ttf"

    return-object p0

    .line 47
    :cond_6
    const-string v0, ".otf"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_7

    const-string p0, "font/otf"

    return-object p0

    .line 48
    :cond_7
    const-string v0, ".mp3"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_8

    const-string p0, "audio/mpeg"

    return-object p0

    .line 49
    :cond_8
    const-string v0, ".m4a"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_14

    const-string v0, ".aac"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_9

    goto :goto_1

    .line 50
    :cond_9
    const-string v0, ".ogg"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_a

    const-string p0, "audio/ogg"

    return-object p0

    .line 51
    :cond_a
    const-string v0, ".png"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_b

    const-string p0, "image/png"

    return-object p0

    .line 52
    :cond_b
    const-string v0, ".jpg"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_13

    const-string v0, ".jpeg"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_c

    goto :goto_0

    .line 53
    :cond_c
    const-string v0, ".webp"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_d

    const-string p0, "image/webp"

    return-object p0

    .line 54
    :cond_d
    const-string v0, ".gif"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_e

    const-string p0, "image/gif"

    return-object p0

    .line 55
    :cond_e
    const-string v0, ".svg"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_f

    const-string p0, "image/svg+xml"

    return-object p0

    .line 56
    :cond_f
    const-string v0, ".ico"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_10

    const-string p0, "image/x-icon"

    return-object p0

    .line 57
    :cond_10
    const-string v0, ".txt"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_11

    const-string p0, "text/plain"

    return-object p0

    .line 58
    :cond_11
    const-string v0, ".xml"

    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result p0

    if-eqz p0, :cond_12

    const-string p0, "application/xml"

    return-object p0

    .line 59
    :cond_12
    const-string p0, "application/octet-stream"

    return-object p0

    .line 52
    :cond_13
    :goto_0
    const-string p0, "image/jpeg"

    return-object p0

    .line 49
    :cond_14
    :goto_1
    const-string p0, "audio/mp4"

    return-object p0

    .line 43
    :cond_15
    :goto_2
    const-string p0, "application/json"

    return-object p0

    .line 41
    :cond_16
    :goto_3
    const-string p0, "application/javascript"

    return-object p0

    .line 40
    :cond_17
    :goto_4
    const-string p0, "text/html"

    return-object p0
.end method

.method private openAt(Ljava/lang/String;J)Ljava/io/InputStream;
    .locals 7
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    .line 134
    :try_start_0
    iget-object v0, p0, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v0, p1}, Landroid/content/res/AssetManager;->openFd(Ljava/lang/String;)Landroid/content/res/AssetFileDescriptor;

    move-result-object v0

    .line 135
    invoke-virtual {v0}, Landroid/content/res/AssetFileDescriptor;->createInputStream()Ljava/io/FileInputStream;

    move-result-object p1
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 136
    nop

    .line 139
    goto :goto_0

    .line 137
    :catch_0
    move-exception v0

    .line 138
    iget-object v0, p0, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v0, p1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object p1

    .line 140
    :goto_0
    const-wide/16 v0, 0x0

    move-wide v2, v0

    .line 141
    :goto_1
    cmp-long v4, v2, p2

    if-gez v4, :cond_2

    .line 142
    sub-long v4, p2, v2

    invoke-virtual {p1, v4, v5}, Ljava/io/InputStream;->skip(J)J

    move-result-wide v4

    .line 143
    cmp-long v6, v4, v0

    if-gtz v6, :cond_1

    .line 144
    invoke-virtual {p1}, Ljava/io/InputStream;->read()I

    move-result v4

    if-gez v4, :cond_0

    goto :goto_2

    .line 145
    :cond_0
    const-wide/16 v4, 0x1

    .line 147
    :cond_1
    add-long/2addr v2, v4

    .line 148
    goto :goto_1

    .line 149
    :cond_2
    :goto_2
    return-object p1
.end method

.method static parseRange(Ljava/lang/String;J)[J
    .locals 13

    .line 80
    const/4 v0, 0x0

    if-nez p0, :cond_0

    return-object v0

    .line 81
    :cond_0
    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    .line 82
    const-string v1, "bytes="

    invoke-virtual {p0, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v1

    if-nez v1, :cond_1

    return-object v0

    .line 83
    :cond_1
    const/4 v1, 0x6

    invoke-virtual {p0, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    .line 84
    const/16 v1, 0x2d

    invoke-virtual {p0, v1}, Ljava/lang/String;->indexOf(I)I

    move-result v1

    .line 85
    if-gez v1, :cond_2

    return-object v0

    .line 87
    :cond_2
    const/4 v2, 0x0

    :try_start_0
    invoke-virtual {p0, v2, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v3

    .line 88
    const/4 v4, 0x1

    add-int/2addr v1, v4

    invoke-virtual {p0, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    .line 90
    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    move-result v1

    const-wide/16 v5, 0x1

    const-wide/16 v7, 0x0

    if-eqz v1, :cond_4

    .line 91
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v9

    .line 92
    cmp-long p0, v9, v7

    if-gtz p0, :cond_3

    return-object v0

    .line 93
    :cond_3
    sub-long v9, p1, v9

    invoke-static {v7, v8, v9, v10}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v9

    .line 94
    sub-long v11, p1, v5

    .line 95
    goto :goto_0

    .line 96
    :cond_4
    invoke-static {v3}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v9

    .line 97
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v1

    if-eqz v1, :cond_5

    sub-long v11, p1, v5

    goto :goto_0

    :cond_5
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v11

    .line 99
    :goto_0
    cmp-long p0, v11, p1

    if-ltz p0, :cond_6

    sub-long v11, p1, v5

    .line 100
    :cond_6
    cmp-long p0, v9, v11

    if-gtz p0, :cond_8

    cmp-long p0, v9, v7

    if-gez p0, :cond_7

    goto :goto_1

    .line 101
    :cond_7
    const/4 p0, 0x2

    new-array p0, p0, [J

    aput-wide v9, p0, v2

    aput-wide v11, p0, v4
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    .line 100
    :cond_8
    :goto_1
    return-object v0

    .line 102
    :catch_0
    move-exception p0

    .line 103
    return-object v0
.end method

.method private static plain(ILjava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;
    .locals 14

    .line 163
    new-instance v7, Landroid/webkit/WebResourceResponse;

    const-string v2, "UTF-8"

    const-wide/16 v9, -0x1

    const/4 v11, 0x0

    const-wide/16 v12, -0x1

    .line 164
    move-object/from16 v8, p2

    invoke-static/range {v8 .. v13}, Lcom/waislamah/app/AssetServer;->headers(Ljava/lang/String;JLjava/lang/String;J)Ljava/util/Map;

    move-result-object v5

    const/4 v6, 0x0

    move-object v0, v7

    move-object/from16 v1, p2

    move v3, p0

    move-object v4, p1

    invoke-direct/range {v0 .. v6}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V

    .line 163
    return-object v7
.end method


# virtual methods
.method public serve(Ljava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;
    .locals 18

    .line 169
    move-object/from16 v1, p0

    move-object/from16 v2, p2

    invoke-static/range {p1 .. p1}, Lcom/waislamah/app/AssetServer;->assetPathFor(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    .line 170
    const-string v4, "text/plain"

    if-nez v3, :cond_0

    const/16 v0, 0x193

    const-string v2, "Forbidden"

    invoke-static {v0, v2, v4}, Lcom/waislamah/app/AssetServer;->plain(ILjava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0

    .line 172
    :cond_0
    invoke-static {v3}, Lcom/waislamah/app/AssetServer;->mimeOf(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v11

    .line 173
    const-string v0, "text/"

    invoke-virtual {v11, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    const/4 v5, 0x0

    const/4 v6, 0x1

    if-nez v0, :cond_2

    const-string v0, "application/javascript"

    invoke-virtual {v11, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_2

    .line 174
    const-string v0, "application/json"

    invoke-virtual {v11, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_2

    const-string v0, "image/svg+xml"

    invoke-virtual {v11, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_2

    .line 175
    const-string v0, "application/xml"

    invoke-virtual {v11, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_1

    goto :goto_0

    :cond_1
    move v7, v5

    goto :goto_1

    :cond_2
    :goto_0
    move v7, v6

    .line 177
    :goto_1
    nop

    .line 178
    nop

    .line 180
    :try_start_0
    iget-object v0, v1, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v0, v3}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 184
    if-eqz v0, :cond_3

    :try_start_1
    invoke-virtual {v0}, Ljava/io/InputStream;->close()V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    goto :goto_2

    :catch_0
    move-exception v0

    .line 188
    :cond_3
    :goto_2
    const-string v0, "UTF-8"

    if-eqz v2, :cond_8

    .line 189
    :try_start_2
    invoke-direct {v1, v3}, Lcom/waislamah/app/AssetServer;->lengthOf(Ljava/lang/String;)J

    move-result-wide v9

    .line 190
    const-wide/16 v12, 0x0

    cmp-long v14, v9, v12

    if-lez v14, :cond_4

    invoke-static {v2, v9, v10}, Lcom/waislamah/app/AssetServer;->parseRange(Ljava/lang/String;J)[J

    move-result-object v2

    goto :goto_3

    :cond_4
    const/4 v2, 0x0

    .line 191
    :goto_3
    if-eqz v2, :cond_6

    .line 192
    aget-wide v12, v2, v6

    aget-wide v14, v2, v5

    sub-long/2addr v12, v14

    const-wide/16 v16, 0x1

    add-long v12, v12, v16

    .line 193
    invoke-direct {v1, v3, v14, v15}, Lcom/waislamah/app/AssetServer;->openAt(Ljava/lang/String;J)Ljava/io/InputStream;

    move-result-object v3

    .line 194
    new-instance v14, Ljava/lang/StringBuilder;

    invoke-direct {v14}, Ljava/lang/StringBuilder;-><init>()V

    const-string v15, "bytes "

    invoke-virtual {v14, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v14

    move-wide v15, v9

    aget-wide v8, v2, v5

    invoke-virtual {v14, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    move-result-object v5

    const-string v8, "-"

    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v5

    aget-wide v8, v2, v6

    invoke-virtual {v5, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    move-result-object v2

    const-string v5, "/"

    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v2

    move-wide v9, v15

    invoke-virtual {v2, v9, v10}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v8

    .line 195
    new-instance v2, Landroid/webkit/WebResourceResponse;

    if-eqz v7, :cond_5

    goto :goto_4

    :cond_5
    const/4 v0, 0x0

    :goto_4
    const/16 v14, 0xce

    const-string v15, "Partial Content"

    .line 196
    move-object v5, v11

    move-wide v6, v12

    invoke-static/range {v5 .. v10}, Lcom/waislamah/app/AssetServer;->headers(Ljava/lang/String;JLjava/lang/String;J)Ljava/util/Map;

    move-result-object v10

    new-instance v9, Lcom/waislamah/app/AssetServer$Bounded;

    invoke-direct {v9, v3, v12, v13}, Lcom/waislamah/app/AssetServer$Bounded;-><init>(Ljava/io/InputStream;J)V

    move-object v5, v2

    move-object v6, v11

    move-object v7, v0

    move v8, v14

    move-object v0, v9

    move-object v9, v15

    move-object v11, v0

    invoke-direct/range {v5 .. v11}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V

    .line 195
    return-object v2

    .line 198
    :cond_6
    if-lez v14, :cond_8

    .line 199
    invoke-direct {v1, v3, v12, v13}, Lcom/waislamah/app/AssetServer;->openAt(Ljava/lang/String;J)Ljava/io/InputStream;

    move-result-object v2

    .line 200
    new-instance v3, Landroid/webkit/WebResourceResponse;

    if-eqz v7, :cond_7

    goto :goto_5

    :cond_7
    const/4 v0, 0x0

    :goto_5
    const/16 v12, 0xc8

    const-string v13, "OK"

    const/4 v8, 0x0

    .line 201
    move-object v5, v11

    move-wide v6, v9

    invoke-static/range {v5 .. v10}, Lcom/waislamah/app/AssetServer;->headers(Ljava/lang/String;JLjava/lang/String;J)Ljava/util/Map;

    move-result-object v10

    move-object v5, v3

    move-object v6, v11

    move-object v7, v0

    move v8, v12

    move-object v9, v13

    move-object v11, v2

    invoke-direct/range {v5 .. v11}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V

    .line 200
    return-object v3

    .line 204
    :cond_8
    iget-object v2, v1, Lcom/waislamah/app/AssetServer;->assets:Landroid/content/res/AssetManager;

    invoke-virtual {v2, v3}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object v2

    .line 205
    new-instance v3, Landroid/webkit/WebResourceResponse;

    if-eqz v7, :cond_9

    goto :goto_6

    :cond_9
    const/4 v0, 0x0

    :goto_6
    const/16 v12, 0xc8

    const-string v13, "OK"

    const-wide/16 v6, -0x1

    const/4 v8, 0x0

    const-wide/16 v9, -0x1

    .line 206
    move-object v5, v11

    invoke-static/range {v5 .. v10}, Lcom/waislamah/app/AssetServer;->headers(Ljava/lang/String;JLjava/lang/String;J)Ljava/util/Map;

    move-result-object v10

    move-object v5, v3

    move-object v6, v11

    move-object v7, v0

    move v8, v12

    move-object v9, v13

    move-object v11, v2

    invoke-direct/range {v5 .. v11}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1

    .line 205
    return-object v3

    .line 207
    :catch_1
    move-exception v0

    .line 208
    const/16 v0, 0x1f4

    const-string v2, "Internal Error"

    invoke-static {v0, v2, v4}, Lcom/waislamah/app/AssetServer;->plain(ILjava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0

    .line 184
    :catchall_0
    move-exception v0

    goto :goto_7

    .line 181
    :catch_2
    move-exception v0

    .line 182
    :try_start_3
    const-string v0, "Not Found"

    const/16 v2, 0x194

    invoke-static {v2, v0, v4}, Lcom/waislamah/app/AssetServer;->plain(ILjava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;

    move-result-object v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 184
    nop

    .line 182
    return-object v0

    .line 185
    :goto_7
    throw v0
.end method
