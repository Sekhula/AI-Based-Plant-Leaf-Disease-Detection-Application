import requests

def get_telegram_chat_id():
    bot_token = "8272952442:AAFLgGQz2l-Zp2ZSFc4Rxk8-sXlf78FvE7o"
    url = f"https://api.telegram.org/bot{bot_token}/getUpdates"
    
    try:
        response = requests.get(url)
        data = response.json()
        
        print("Response from Telegram API:")
        print(f"Status: {data.get('ok')}")
        print(f"Number of results: {len(data.get('result', []))}")
        
        if data['ok'] and data['result']:
            print("\nFound messages! Here's your Chat ID:")
            for update in data['result']:
                chat_id = update['message']['chat']['id']
                print(f"Chat ID: {chat_id}")
                return chat_id
        else:
            print("\nNo messages found. Please send a message to your bot first.")
            return None
            
    except Exception as e:
        print(f"Error: {e}")
        return None

if __name__ == "__main__":
    print("🌿 Telegram Chat ID Finder")
    print("=" * 30)
    print("1. First, send a message to @MarkosDiseasebot on Telegram")
    print("2. Then run this script to get your Chat ID")
    print("=" * 30)
    
    input("Press Enter after you've sent a message to your bot...")
    
    chat_id = get_telegram_chat_id()
    
    if chat_id:
        print(f"\n✅ Success! Your Chat ID is: {chat_id}")
        print(f"\nAdd this to your code:")
        print(f"TELEGRAM_CHAT_ID = \"{chat_id}\"")
    else:
        print("\n❌ No Chat ID found. Make sure you sent a message to your bot.")